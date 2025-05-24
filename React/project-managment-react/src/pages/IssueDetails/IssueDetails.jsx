import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "react-router-dom";
import CreateCommentForm from "./CreateCommentForm";
import CommentCard from "./CommentCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { updateIssueStatus, fetchIssueById } from "@/Redux/Issue/Action";
import { fetchComments } from "@/Redux/Comment/Action";

const IssueDetails = () => {
  const { projectId, issueId } = useParams();
  const dispatch = useDispatch();
  const { issueDetails } = useSelector((store) => store.issue);
  const { comments } = useSelector((store) => store.comment); // ✅ fixed selector

  const handleUpdateIssueStatus = (status) => {
    dispatch(updateIssueStatus({status,id:issueId}))
    console.log(status);
  };

  useEffect(() => {
    dispatch(fetchIssueById(issueId));
    dispatch(fetchComments(issueId))
  }, [issueId]);

  return (
    <div className="px-20 py-8  bg-gray-200 text-white ">
      <div className="flex justify-between border p-10 rounded-lg">
        <ScrollArea className="h-[80vh] w-[60%]">
          <div>
            <h1 className="text-lg  text-blue-700 font-extrabold uppercase">
              {issueDetails?.title}
            </h1>

            <div className="py-5">
              <h2 className="font-semibold text-blue-900 underline ">Description</h2>
              <p className="text-blue-500 p-1 bg-white rounded-2xl text-sm mt-3">
                {issueDetails?.description || "No description"}
              </p>
            </div>

            <div className="mt-5">
              <h1 className="pb-3 text-blue-900 font-semibold underline">Activity</h1>
              <Tabs defaultValue="comments" className="w-[400px]">
                <TabsList>
                  <TabsTrigger className="mr-2" value="all">All</TabsTrigger>
                  <TabsTrigger value="comments">Comments</TabsTrigger>
                  {/* <TabsTrigger value="history">History</TabsTrigger> */}
                </TabsList>
                <TabsContent value="all">
                {comments.map((item, index) => (
                    <CommentCard item={item} key={index} />
                  ))}
                </TabsContent>
                <TabsContent value="comments">
                  <CreateCommentForm issueId={issueId} />
                  {comments.map((item, index) => (
                    <CommentCard item={item} key={index} />
                  ))}
                </TabsContent>
                {/* <TabsContent value="history">
                   Not Found
                </TabsContent> */}
              </Tabs>
            </div>
          </div>
        </ScrollArea>

        <div className="w-full lg:w-[30%] space-y-2  ">
          <Select onValueChange={handleUpdateIssueStatus} >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="To Do" />
            </SelectTrigger>
            <SelectContent className="font-bold bg-white text-blue-600" >
              <SelectItem value="pending">To Do</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>

          <div className="border rounded-lg mt-11">
            <p className="border-b py-3 px-5 bg-blue-500 rounded">Details</p>
            <div className="p-5 bg-gray-200">
              <div className="space-y-7">
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem] font-semibold text-blue-900 underline">Assignee</p>
                  {issueDetails?.assignee?.fullName? <div className="flex items-center gap-3 text-blue-500 font-bold">
                    <Avatar className="h-8 w-8 text-xs font-extrabold bg-white ">
                      <AvatarFallback>{issueDetails?.assignee?.fullName[0]}</AvatarFallback>
                    </Avatar>
                    <p>{issueDetails?.assignee?.fullName || "Not Assigned"}</p>
                  </div>:<p>unassigned</p>
                  }
                 
                </div>
                {/* <div className="flex gap-10 items-center">
                  <p className="w-[7rem]">Labels</p>
                  <p>None</p>
                </div> */}
                <div className="flex gap-10 items-center ">
                  <p className="w-[7rem] font-semibold text-blue-900 underline">Status</p>
                  <Badge className="text-blue-600 bg-white">{issueDetails?.status}</Badge>
                </div>
                <div className="flex gap-10 items-center">
                  <p className="w-[7rem] font-semibold text-blue-900 underline">Release</p>
                  <p className="text-blue-500 font-bold ">{issueDetails?.releaseDate || "N/A"}</p>
                </div>
              
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
};

export default IssueDetails;
