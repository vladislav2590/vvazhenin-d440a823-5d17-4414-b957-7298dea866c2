export enum Role {
  Admin,
  Viewer,
  Editor,
}

export const RoleHierarchy: Record<Role, Role[]> = {
  [Role.Viewer]: [Role.Viewer],
  [Role.Editor]: [Role.Editor, Role.Viewer],
  [Role.Admin]: [Role.Editor, Role.Viewer, Role.Admin],
};
