import * as Yup from "yup";

export const Promotions_Videos__Form__Validation__Schema = Yup.object().shape({
  title: Yup.string().required().label("Title"),
  isPublished: Yup.boolean().optional().nullable().label("Featured"),
  description: Yup.string().optional().nullable().label("description"),
   video: Yup.object()
    .shape({
      path: Yup.string().optional().nullable().label("Path"),
      provider: Yup.string().optional().nullable().label("Provider"),
    })
    .label("Video"),
});

export type IPromoVideosFormState = Yup.InferType<
  typeof Promotions_Videos__Form__Validation__Schema
>;