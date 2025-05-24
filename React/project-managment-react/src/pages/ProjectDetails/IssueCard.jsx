import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { DotsVerticalIcon, PersonIcon } from "@radix-ui/react-icons"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import UserList from "./UserList"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { deleteIssue } from "@/Redux/Issue/Action"

export const IssueCard = ({item , projectId}) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleIssueDelete=()=>{
        dispatch(deleteIssue(item.id))
    }

  return (
    <Card className="rounded-md py-1 pb-2 bg-white" >
             <CardHeader className="py-0 pb-1" >
                < div className="flex justify-between items-center" >
                     <CardTitle className="cursor-pointer p-2" onClick={()=>navigate(`/project/${projectId}/issue/${item.id}`) } >
                        {item.title}
                     </CardTitle>
                     <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button className="rounded-full" size="icon" variant="ghost" ><DotsVerticalIcon/></Button>
                        </DropdownMenuTrigger>

                  
                       <DropdownMenuContent className="bg-white text-blue-700 font-bold">
                        
                       <DropdownMenuItem>In Progress</DropdownMenuItem>
                       <DropdownMenuItem>Done </DropdownMenuItem>
                       <DropdownMenuItem>Edit</DropdownMenuItem>
                       <DropdownMenuItem onClick={handleIssueDelete} >Delete</DropdownMenuItem>
                       </DropdownMenuContent>
                   

                     </DropdownMenu>
                    </div> 
             </CardHeader>
             <CardContent className="py-0" >
                <div className="flex items-center justify-between" >
                    <p className="font-bold text-pink-500">Assigned member</p>
                    <DropdownMenu className="w-[30rem] border border-red-400" >
                        <DropdownMenuTrigger> 
                            <Button size="icon" className="bg-gray-900 hover:text-black text-white rounded-full" > 
                                <Avatar>
                                    <AvatarFallback>
                                            <PersonIcon></PersonIcon>
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <UserList issueDetails={item}/>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
             </CardContent>
    </Card>
  )
}
