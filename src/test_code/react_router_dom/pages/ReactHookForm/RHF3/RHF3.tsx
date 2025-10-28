import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "../RHFComponents/TextField";
import {
  userFormSchema,
  type UserFormValuesType,
} from "../schema/formSchema";
// import { SelectField } from "../../Components/FormFields/SelectField/SelectField";
// import { PrimeButton } from "../../Components/buttons";
// import { AppRadioGroup } from "../../Components/FormFields/RadioGroup/RadioGroup";
import { useEffect } from "react";
// import { TextField } from "../RHF2/TextField";
import SelectField from "../RHFComponents/selectField";
import { AppRadioGroup } from "../RHFComponents/appRadioGroup";
import PrimeButton from "../RHFComponents/primeButton";

export const RHF3: React.FC<{
  onSave: (d: UserFormValuesType) => void;
  onCancel: (e: any) => void;
  data?: any;
  isSubmitting?: boolean;
}> = (props) => {

  const methods = useForm<UserFormValuesType>({
    resolver: zodResolver(userFormSchema as any),
    defaultValues: {
      cnic: undefined,
      phone: undefined,
      districts: [],
      education_id: undefined,
      email: undefined,
      gender_id: undefined,
      name: undefined,
      password: undefined,
      roles: undefined,
      // shift: true,
      bio: undefined,
      blood_group_id: undefined,
      department_id: undefined,
      designation_id: undefined,
      profile_image: undefined,
      status: 1,
      report_to_id: undefined,
    },
  });

  const setFormDataToEdit = () => {
    if (!props.data) return;
    const d = props.data;
    const temp: UserFormValuesType = {
      id: d.id,
      cnic: d.cnic,
      phone: d.phone,
      districts: d.districts.map((x: any) => x.id),
      education_id: d.education?.id,
      email: d.email,
      gender_id: d.gender?.id,
      name: d.name,
      password: d.password ?? undefined,
      roles: d.roles.map((x: any) => x.id),
      // shift: d.shift == 1 ? true : false,
      bio: d.bio,
      blood_group_id: d.bloodGroup?.id,
      department_id: d.department?.id,
      designation_id: d.designation?.id,
      profile_image: d.profile_image ?? undefined,
      status: d.status,
      report_to_id: parseInt(d.reportToId ?? undefined),
    };
    methods.reset(temp);
  };

  const onSubmit = async (data: any) => {
    await props.onSave(data);
    // console.log(data)
  };

  useEffect(() => {
    setFormDataToEdit();
  }, [props.data]);

  return (
    <FormProvider {...methods}>
      
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          style={{ width: "100%" }}
          className="grid grid-cols-12 gap-3"
        >
          <div className="col-span-4">
            <TextField name="name" label="Name *" placeHolder="Name" />
          </div>

          <div className="col-span-4">
            <TextField
              name="email"
              label="Email *"
              placeHolder="Email"
            //   type="email"
            />
          </div>
          <div className="col-span-4">
            <TextField
              name="password"
              label={`${props.data ? "Update Password" : "Password *"}`}
              placeHolder="Password"
              type="password"
            />
          </div>

          <div className="col-span-4">
            <SelectField
              name="gender_id"
              label="Gender *"
              options={[{label:'Male',value:'male'}]}
              
            />
          </div>

          <div className="col-span-4">
            <SelectField
              mode="multiple"
              name="roles"
              label="Roles *"
              options={[{label:'developer', value: 'developer'}]}
            />
          </div>

          <div className="col-span-4">
            <TextField
              name="cnic"
              label="CNIC *"
              placeHolder="CNIC"
              type="number"
            />
          </div>

          <div className="col-span-4">
            <TextField
              name="phone"
              label="Contact No *"
              placeHolder="Contact No"
            />
          </div>

          <div className="col-span-4">
            <SelectField
              name="education_id"
              label="Education"
              />
          </div>

          {/* {
                        !props.data && <div
                            className="col-span-4"
                        >
                            <TextField
                                name="password"
                                label="Password *"
                                placeholder="Password"
                            />
                        </div>
                    } */}

          <div className="col-span-4">
            <TextField name="dob" label="Date of Birth (Date)" type="date" />
          </div>

          <div className="col-span-4">
            <AppRadioGroup
              name="status"
              label="Status *"
              options={[
                {
                  label: "Active",
                  value: 1,
                },
                {
                  label: "Inactive",
                  value: 0,
                },
              ]}
            />
          </div>

          <div className="col-span-4">
            <SelectField
              name="department_id"
              label="Department *"
              
            />
          </div>

          <div className="col-span-4">
            <SelectField
              name="designation_id"
              label="Designation *"
              
            />
          </div>

          <div className="col-span-4">
            <SelectField
              name="blood_group_id"
              label="Blood Group"
              
            />
          </div>

          <div className="col-span-4">
            <TextField name="bio" label="Bio" />
          </div>

          {!props.data && <div className="col-span-4"></div>}
          <div className="col-span-4">
            <SelectField
              name="report_to_id"
              label="Report To *"
              
            />
          </div>
          <div className="col-span-4">
            <SelectField
              name="districts"
              label="Select Districts *"
              
              mode="multiple"
            />
          </div>

          <div className="col-span-12 flex justify-end h-full items-end pb-6">
            <PrimeButton
              danger
              onClick={(e) => {
                props.onCancel(e);
              }}
              style={{
                width: "auto",
              }}
            >
              Close
            </PrimeButton>

            <PrimeButton
              type="primary"
              style={{
                width: "auto",
                marginLeft: "12px",
              }}
              htmlType="submit"
              loading={props.isSubmitting}
              disabled={props.isSubmitting}
            >
              Save Changes
            </PrimeButton>
          </div>
        </form>
    
    </FormProvider>
  );
};
