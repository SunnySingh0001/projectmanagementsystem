import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { assignedUserToIssue } from "@/Redux/Issue/Action"
import { useDispatch, useSelector } from "react-redux"

const UserList = ({issueDetails}) => {
  const{project} = useSelector(store => store)
  const dispatch = useDispatch()
  const handleAssignIssueToUser=(userId)=>{
    dispatch(assignedUserToIssue({issueId:issueDetails.id , userId}))
  }


  return (
    <div className="space-y-2 bg-white " >
        <div className="border rounded-md text-pink-500 font-bold " >
                <p className="py-2 px-3" > {issueDetails.assignee?.fullName || "Unassigne"} </p>
        </div>
{project.projectDetails?.team.map((item)=><div 
onClick={()=>handleAssignIssueToUser(item.id)}
key={item} className="py-2 group  cursor-pointer flex items-center space-x-4 rounded-md border px-4" >
<Avatar className="text-blue-600  font-extrabold">
          <AvatarFallback className="">
            {item.fullName[0]}
          </AvatarFallback>
       </Avatar>
       <div className="space-y-1 text-pink-600 font-bold" >
           <p className="text-sm leading-none" >{item.fullName}</p>
           <p className="text-sm text-muted-foreground" >@{item.fullName.toLowerCase()}</p>
       </div>
</div>)}
      

    </div>
  )
}

export default UserList