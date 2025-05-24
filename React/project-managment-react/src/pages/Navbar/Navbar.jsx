import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import CreateProjectForm from '../Project/CreateProjectForm';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { PersonIcon } from '@radix-ui/react-icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '@/Redux/Auth/Action';

const Navbar = () => {
  const { auth } = useSelector((store) => store);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="border-b py-4 px-5 flex items-center justify-between bg-[oklch(30.6%_0.30_300.717)] text-green-700 shadow-md">
      <div className="flex items-center gap-5">
        <motion.p
          onClick={() => navigate('/')} 
          className="cursor-pointer font-bold text-xl tracking-wide text-white hover:text-blue-400 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Project Management
        </motion.p>

        <Dialog>
          <DialogTrigger>
            New Project
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Create New Project</DialogHeader>
            <CreateProjectForm />
          </DialogContent>
        </Dialog>

        <motion.button
          onClick={() => navigate('/upgrade_plan')} 
          className="px-4 py-2 rounded hover:bg-blue-600 hover:text-white transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Upgrade
        </motion.button>
      </div>

      <div className="flex gap-3 items-center">
        <DropdownMenu>
          <DropdownMenuTrigger>
            
              <PersonIcon />
            
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={handleLogout} className="bg-blue-200" >Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <p className="text-white font-bold text-sm">{auth.user?.fullName}</p>
      </div>
    </div>
  );
};

export default Navbar;