import {
  BooleanField,
  BooleanInput,
  Datagrid,
  Edit,
  EditButton,
  EmailField,
  List,
  SimpleForm,
  TextField,
  TextInput,
} from "react-admin";

export const UserList = (props: any) => (
  <List {...props}>
    <Datagrid>
      <TextField source={'id' as any} />
      <EmailField source={'email' as any} />
      <BooleanField source={'is_active' as any} />
      <BooleanField source={'is_superuser' as any} />
      <EditButton />
    </Datagrid>
  </List>
);

export const UserEdit = (props: any) => (
  <Edit {...props}>
    <SimpleForm>
      <TextInput source={'id' as any} />
      <TextInput source={'email' as any} />
      <BooleanInput source={'is_active' as any} />
      <BooleanInput source={'is_superuser' as any} />
    </SimpleForm>
  </Edit>
);
