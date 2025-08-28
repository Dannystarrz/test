import * as yup from "yup";

export const schema = yup.object().shape({
  nameOfDiocesanChaplain: yup.string().required("Name of Diocesan Chaplain is required"),
  nameOfDiocesanCoordinator: yup.string().required("Name of Diocesan Coordinator is required"),
  nameOfDiocese: yup.string().required("Name of Diocese is required"),
  nameOfProvince: yup.string().required("Name of Province is required"),
  numberOfDiocesanChaplain: yup
  .string()
  .matches(/^\d+$/, "Must be digits only")
  .required("Number of Diocesan Chaplain is required"),
  numberOfDiocesanCoordinator:  yup
  .string()
  .matches(/^\d+$/, "Must be digits only")
  .required("Number of Diocesan Coordinator is required"),
  amountPaidForDelegates: yup.number().integer("Amount must be an integer").positive("Amount must be positive").required("Amount paid for Delegates is required"),
  Delegate1: yup.string().required("Please enter a Delegates name"),
  specialRequest: yup.string(),
  acknowledge: yup
    .boolean()
    .oneOf([true], "You must acknowledge before continuing"),
});