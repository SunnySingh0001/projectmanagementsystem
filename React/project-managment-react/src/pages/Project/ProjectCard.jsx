import { Card } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { DotFilledIcon, DotsVerticalIcon } from '@radix-ui/react-icons';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteProject, fetchProjectById } from '@/Redux/Project/Action';
import { PaperPlaneIcon } from "@radix-ui/react-icons";
import { useEffect } from 'react';

const ProjectCard = ({ item }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteProject(item.id)); // ✅ fixed here
  };

  return (
    <Card className="p-5 w-full lg:max-w-3xl border-blue-800 bg-gray-300 text-white">
      <div className="space-y-5">
        <div className="space-y-2">
          <div className="flex justify-between">
            <div className="flex items-center gap-5">
              <h1 onClick={() => navigate(`/project/${item.id}`)} className="cursor-pointer text-blue-600 uppercase text-lg font-extrabold ">
                {item.name}
              </h1>
            
              <p className="text-l text-blue-600  mr-4  bg-white p-1 rounded-2xl">{item.category}</p>
            </div>
           <h1 className='text-red-500' >
          <PaperPlaneIcon
              className=" rounded-2xl p-4  text-white cursor-pointer bg-blue-500 hover:bg-pink-500"
              onClick={handleDelete}
              
            /> Delete </h1> 
            
          </div>

          <p className="text-blue-500 bg-white rounded-2xl p-1 ">{item.description}</p>
        </div>

        <div className="flex flex-wrap gap-2 items-center bg-white text-pink-500 font-extrabold rounded-2xl p-1">
          {item.tags.map((tag, index) => (
            <Badge key={`${item.id}-${index}`} variant="outline">
              {tag}
            </Badge>
          ))} 
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
