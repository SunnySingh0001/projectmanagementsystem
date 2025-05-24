import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { TrashIcon } from "@radix-ui/react-icons";
import { useDispatch } from "react-redux";
import { deleteComment } from "@/Redux/Comment/Action";

const CommentCard = ({ item }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    // ✅ Pass just the comment ID — not an object
    dispatch(deleteComment(item.id));
  };

  return (
    <div className="flex justify-between bg-gray-700 text-white p-4 rounded-lg mb-2">
      <div className="flex items-start gap-4 w-full">
        <Avatar>
          <AvatarFallback className="bg-black text-white">
            {item.user?.fullName?.[0] || "U"}
          </AvatarFallback>
        </Avatar>
        <div className="flex-grow space-y-1">
          <p className="font-semibold">{item.user?.fullName || "Unknown User"}</p>
          <p className="text-sm">{item.content}</p>
        </div>
        <Button
          onClick={handleDelete}
          className="rounded-full "
          variant="ghost"
          size="icon"
        >
          <TrashIcon />
          Delete comment
        </Button>
      </div>
    </div>
  );
};

export default CommentCard;
