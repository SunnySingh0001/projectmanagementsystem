import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import "./auth.css";

const Auth = () => {
  const [active, setActive] = useState(true);

  return (
    <div className='loginContainer'>
      <div className='box'>
        <div className='minContainer'>
          <div className='loginBox'>
            {/* Smooth Animation for Switching */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active ? "login" : "signup"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {active ? <Login /> : <Signup />}
              </motion.div>
            </AnimatePresence>

            {/* Toggle Between Login & Signup */}
            <div className="auth-toggle">
              <span>{active ? "Don't have an account?" : "Already have an account?"}</span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActive(!active)}
                className="toggle-button"
              >
                {active ? "Signup" : "Signin"}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
