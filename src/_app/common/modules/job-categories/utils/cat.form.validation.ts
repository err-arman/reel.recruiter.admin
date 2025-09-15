import * as Yup from "yup";
//

export const Category__Form__Validation__Schema = Yup.object().shape({
  name: Yup.string().required().label("Name"),
  isFeatured: Yup.boolean().optional().nullable().label("Featured"),
  shortDescription: Yup.string()
    .optional()
    .nullable()
    .label("Short description"),
  longDescription: Yup.string().optional().nullable().label("Long description"),
  logo: Yup.object()
    .shape({
      path: Yup.string().optional().nullable().label("Path"),
      provider: Yup.string().optional().nullable().label("Provider"),
    })
    .label("Logo"),
});

export type ICategoryFormState = Yup.InferType<
  typeof Category__Form__Validation__Schema
>;
