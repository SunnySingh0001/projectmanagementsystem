import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "@radix-ui/react-icons"
import InviteUserForm from "./InviteUserForm"
import IssueList from "./IssueList"
import ChatBox from "./ChatBox"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { useEffect } from "react"
import { fetchProjectById } from "@/Redux/Project/Action"

const ProjectDetails = () => {
  const dispatch = useDispatch()
  const { project } = useSelector((store) => store)
  const { id } = useParams()

  useEffect(() => {
    dispatch(fetchProjectById(id))
  }, [id])

  const handleProjectInvitation = () => {}

  return (
    <div className=" bg-gray-200 lg:px-10  text-green min-h-screen">
      <div className="lg:flex gap-6 justify-between pb-6">
        <ScrollArea className="h-screen lg:w-[70%] pr-2">
          <div className="text-blue-800 py-6 px-2">
            <h1 className="text-2xl font-bold mb-3 text-blue-800">
              {project.projectDetails?.name}
            </h1>

            <div className="space-y-6 text-base">
              <p className="max-w-3xl text-blue-800 bg-white rounded-2xl">
                {project.projectDetails?.description}
              </p>

              <div className="flex items-start">
                <p className="w-36 font-medium text-blue-800 underline">Project Lead :</p>
                <p>{project.projectDetails?.owner?.fullName}</p>
              </div>

              <div className="flex items-start">
                <p className="w-36 font-medium text-blue-800 underline">Members :</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.projectDetails?.team.map((member, index) => (
                    <Avatar
                      className="cursor-pointer bg-white"
                      key={index}
                    >
                      <AvatarFallback>
                        {member.fullName?.[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  ))}

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleProjectInvitation}
                        className="ml-2 bg-gray-800 hover:bg-gray-700 "
                      >
                        <PlusIcon className="w-4 h-4 mr-1" />
                        Invite
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="">
                     
                        Invite User
                      
                      <InviteUserForm />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="flex items-start">
                <p className="w-36 font-medium text-blue-800 underline">Category :</p>
                <p>{project.projectDetails?.category}</p>
              </div>

              <div className="flex items-start">
                <p className="w-36 font-medium text-blue-800 underline">Lead Badge :</p>
                <Badge variant="secondary" className="bg-blue-800 text-white">
                  {project.projectDetails?.owner?.fullName}
                </Badge>
              </div>
            </div>

            {/* Tasks Section */}
            <section className="pt-10">
              <p className="text-xl font-semibold text-blue-800 border-b text-blue-800 pb-3">
                Tasks
              </p>
              <div className="flex flex-col md:flex-row gap-5 pt-5">
                <IssueList status="pending" title="Todo List" />
                <IssueList status="in_progress" title="In Progress" />
                <IssueList status="done" title="Done" />
              </div>
            </section>
          </div>
        </ScrollArea>

        {/* Chat Section */}
        <div className="lg:w-[30%] rounded-md sticky top-10 mt-5 lg:mt-0">
          <ChatBox />
        </div>
      </div>
    </div>
  )
}

export default ProjectDetails
