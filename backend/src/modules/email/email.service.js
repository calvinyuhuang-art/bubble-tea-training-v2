import nodemailer from 'nodemailer';
import { env } from '../../config/env.js';

function getDisplayName(user) {
  return `${user?.firstName || ''} ${user?.lastName || ''}`.trim() ||
    user?.username ||
    'Trainee';
}

function getConfiguredStatus() {
  return Boolean(
    env.smtpHost &&
      env.smtpPort &&
      env.smtpUser &&
      env.smtpPass &&
      env.smtpFrom,
  );
}

function uniqueEmails(recipients) {
  const seen = new Set();

  return (recipients || [])
    .map((recipient) => String(recipient?.email || recipient || '').trim())
    .filter((email) => {
      if (!email) {
        return false;
      }

      const normalizedEmail = email.toLowerCase();

      if (seen.has(normalizedEmail)) {
        return false;
      }

      seen.add(normalizedEmail);
      return true;
    });
}

function logEmailStatus({ eventType, recipientCount, status, reason }) {
  const suffix = reason ? ` reason=${reason}` : '';
  console.log(
    `email event=${eventType} recipients=${recipientCount} status=${status}${suffix}`,
  );
}

function createTransporter() {
  return nodemailer.createTransport({
    host: env.smtpHost,
    port: env.smtpPort,
    secure: env.smtpPort === 465,
    auth: {
      user: env.smtpUser,
      pass: env.smtpPass,
    },
  });
}

export async function sendEmail({ eventType, to, subject, text }) {
  const recipients = uniqueEmails(to);

  if (!getConfiguredStatus()) {
    logEmailStatus({
      eventType,
      recipientCount: recipients.length,
      status: 'skipped',
      reason: 'not_configured',
    });
    return { status: 'skipped', reason: 'not_configured', recipientCount: recipients.length };
  }

  if (recipients.length === 0) {
    logEmailStatus({
      eventType,
      recipientCount: 0,
      status: 'skipped',
      reason: 'no_recipients',
    });
    return { status: 'skipped', reason: 'no_recipients', recipientCount: 0 };
  }

  try {
    await createTransporter().sendMail({
      from: env.smtpFrom,
      to: recipients,
      subject,
      text,
    });

    logEmailStatus({
      eventType,
      recipientCount: recipients.length,
      status: 'sent',
    });
    return { status: 'sent', recipientCount: recipients.length };
  } catch (error) {
    logEmailStatus({
      eventType,
      recipientCount: recipients.length,
      status: 'failed',
      reason: error.message,
    });
    return {
      status: 'failed',
      reason: error.message,
      recipientCount: recipients.length,
    };
  }
}

export async function sendExamAssignedEmail({ assignment, trainee }) {
  return sendEmail({
    eventType: 'assigned',
    to: [trainee],
    subject: `Exam assigned: ${assignment.assignedExam.examTitle}`,
    text: [
      `Hi ${getDisplayName(trainee)},`,
      '',
      'A new exam has been assigned.',
      `Exam: ${assignment.assignedExam.examTitle}`,
      '',
      'Please sign in to Bubble Tea Training to complete it.',
    ].join('\n'),
  });
}

export async function sendExamSubmittedEmail({ submission, recipients }) {
  return sendEmail({
    eventType: 'submitted',
    to: recipients,
    subject: `Exam submitted: ${submission.examTitle}`,
    text: [
      `${submission.traineeName} submitted an exam.`,
      '',
      `Exam: ${submission.examTitle}`,
      `Submitted: ${new Date(submission.createdAt).toLocaleString()}`,
      '',
      'Please review the submission when available.',
    ].join('\n'),
  });
}

export async function sendReviewCompletedEmail({ submission, trainee }) {
  return sendEmail({
    eventType: 'reviewed',
    to: [trainee],
    subject: `Review completed: ${submission.examTitle}`,
    text: [
      `Hi ${getDisplayName(trainee)},`,
      '',
      `Your review for ${submission.examTitle} has been completed.`,
      '',
      'Please check in with your manager for next steps.',
    ].join('\n'),
  });
}
