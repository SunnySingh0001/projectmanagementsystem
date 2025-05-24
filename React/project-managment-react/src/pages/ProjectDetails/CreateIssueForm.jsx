import React from "react";
import { useForm } from "react-hook-form";
import { Form, FormItem, FormControl, FormField, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { createIssue, fetchIssues } from "@/Redux/Issue/Action";

const CreateIssueForm = ({ status, onClose }) => {
  const { id: projectId } = useParams();
  const dispatch = useDispatch();

  const form = useForm({
    defaultValues: {
      issueName: "",
      description: "",
    },
  });

  const onSubmit = async (data) => {
    const payload = {
      title: data.issueName,
      description: data.description,
      projectId,
      status,
    };

    await dispatch(createIssue(payload));
    await dispatch(fetchIssues(projectId)); // ✅ refetch issues

    form.reset(); // ✅ reset form fields

    if (onClose) onClose(); // ✅ close dialog if passed from parent
  };

  return (
    <div>
      <Form {...form}>
        <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="issueName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    className="border w-full border-gray-700 py-5 px-5"
                    placeholder="Issue name..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    className="border w-full border-gray-700 py-5 px-5"
                    placeholder="Description..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full py-5">
            Create Issue
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default CreateIssueForm;
