import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { fetchChatByProject, fetchChatMessages, sendMessage } from "@/Redux/Chat/Action";
import { PaperPlaneIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ChatBox = () => {
  const [message, setMessage] = useState("");
  const { auth, chat } = useSelector(store => store);
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchChatByProject(id));
  }, [id]);

  useEffect(() => {
    if (chat.chat?.id) {
      dispatch(fetchChatMessages(chat.chat.id));
    }
  }, [chat.chat?.id]);

  const handleSendMessage = () => {
    dispatch(sendMessage({
      senderId: auth.user?.id,
      projectId: id,
      content: message,
    }));
    setMessage("");

  };

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  return (
    <div className="sticky mt-7">
      <div className="border rounded-2xl bg-gray-300">
        <h1 className="border-b rounded-2xl p-5 text-white font-bold bg-blue-400 flex ">Project Discussion Chat Box</h1>

        <ScrollArea className="h-[32rem] w-full p-5 flex gap-3 flex-col">
          {chat.messages?.map((item, index) => (
            item.sender.id !== auth.user.id ? (
              <div className="flex gap-2 mb-2 justify-start" key={item.id}>
                <Avatar>
                  <AvatarFallback className="bg-blue-800 text-white ">#</AvatarFallback>
                </Avatar>
                <div className="space-y-2 py-2 px-5 border rounded-ss-2xl bg-white rounded-e-xl">
                  <p className="text-blue-600 font-bold"  >{item.sender?.fullName}</p>
                  <p className="text-blue-800">{item.content}</p>
                </div>
              </div>
            ) : (
              <div className="flex gap-2 mb-2 justify-end" key={item.id}>
                <div className="space-y-2 py-2 px-5 border rounded-se-2xl bg-blue-200 rounded-s-xl">
                  <p className="text-blue-700 font-bold" >{item.sender?.fullName}</p>
                  <p className="text-white font-medium ">{item.content}</p>
                </div>
                <Avatar>
                  <AvatarFallback className="bg-white text-pink-400">@</AvatarFallback>
                </Avatar>
              </div>
            )
          ))}
        </ScrollArea>

       <div className="relative p-0">
  <Input
    placeholder="type message..."
    className="py-7 pr-10 mb-2 border-t outline-none focus:outline-none focus:ring-0 rounded-2xl bg-white border-b-0 border-x-0 w-full"
    value={message}
    onChange={handleMessageChange}
  />
  <PaperPlaneIcon
    className="absolute top-1/2 right-2 transform -translate-y-1/2 rounded-2xl p-3 text-white cursor-pointer bg-blue-500 hover:bg-pink-500"
    onClick={handleSendMessage}
         
  />
</div>

      </div>
    </div>
  );
};

export default ChatBox;
