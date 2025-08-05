import * as yup from "yup";

const contactSchema = yup.object().shape({
    name: yup.string().min(3, "نام باید حداقل ۳ کاراکتر باشد").required("فیلد نام اجباری است"),
    lastName: yup.string().min(3, "نام خانوادگی باید حداقل ۳ کاراکتر باشد").required("فیلد نام خانوادگی اجباری است"),
    email: yup.string().email("ایمیل نامعتبر است").required("فیلد ایمیل اجباری است"),
    phone: yup.string().matches(/^[0-9]{10}$/, "شماره تلفن باید ۱۰ رقمی باشد").required("فیلد تلفن اجباری است"),
  });
  
  export default contactSchema;