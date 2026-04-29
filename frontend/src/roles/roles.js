export const ROLES = {
  trainee: 'trainee',
  manager: 'manager',
  owner: 'owner',
};

export const ROLE_OPTIONS = [
  { value: ROLES.trainee, label: 'Trainee' },
  { value: ROLES.manager, label: 'Manager' },
  { value: ROLES.owner, label: 'Owner' },
];

export const ROLE_HOME_PATHS = {
  [ROLES.trainee]: '/trainee',
  [ROLES.manager]: '/manager',
  [ROLES.owner]: '/owner',
};
