import { Form, FormField } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormItem } from "@/components/ui/form";
import { FormControl } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FormMessage } from "@/components/ui/form";
import { useDispatch } from "react-redux";
import { inviteToProject } from "@/Redux/Project/Action";
import { useParams } from "react-router-dom";

const InviteUserForm = () => {
     const dispatch = useDispatch()
     const {id} = useParams();
     const form = useForm({
        defaultValues: {
          email: "",
         
        },
      });
    
      const onSubmit = (data) => {
        dispatch(inviteToProject({email:data.email,projectId:id}))
        console.log("create project data", data);
      };

  return (
    <div className="">
         <Form {...form}>
    <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Input
                {...field}
                type="text"
                className="border w-full bg-white py-5 px-5"
                placeholder="User email...."
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />        
          <Button type="submit" className="w-full py-5">
            Invite User
          </Button>
    
    </form>
  </Form>
  </div>
  )
}

export default InviteUserForm