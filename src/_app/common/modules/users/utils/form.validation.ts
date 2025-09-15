import * as Yup from "yup";

export const UPDATE_USER_FORM_SCHEMA = Yup.object().shape({
  name: Yup.string().required().label("Name"),
  email: Yup.string().email().required().label("Email"),
  roles: Yup.array(Yup.string()).required().label("Roles"),
  avatar: Yup.object()
    .shape({
      path: Yup.string().optional().nullable().label("Path"),
      provider: Yup.string().optional().nullable().label("Provider"),
    })
    .label("Avatar"),
});

export interface IUsersUpdateFormType {
  name: string;
  email: string;
  roles: string[];
  avatar: {
    path: any;
    provider: any;
  };
}

export const CHANGE_USER_PASSWORD_FORM_SCHEMA = Yup.object().shape({
  password: Yup.string()
    .min(8, "Password should have at least 8 characters.")
    .required()
    .label("Name"),
  confirmPassword: Yup.string()
    .min(8, "Password should have at least 8 characters.")
    .required()
    .oneOf([Yup.ref("password")])
    .label("Confirm Password"),
});

export interface IPasswordFormType {
  password: string;
}

export interface IUsersUpdateFormType {
  name: string;
  email: string;
  roles: string[];
  avatar: {
    path: any;
    provider: any;
  };
}
