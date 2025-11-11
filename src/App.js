import { Box } from '@mui/material';
import { motion } from "motion/react"
import './App.css';

function App() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        bgcolor: '#ae20b3ff',
      }}>
        <Box sx={{
          backgroundColor: "#ff0000ff",
          height: "30rem",
          width: "30rem",
          borderRadius: "100%",
          left: "50px",
          position: "absolute",
          display: "flex",
          justifyContent: "center",
          padding: "0rem",
          alignItems: "center"}}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              style={{
                width: "3rem",
                height: "30rem",
                backgroundColor: "#ffffffff"
              }}
            >
            </motion.div>
            <motion.div
              
              animate={{ rotate: "360deg" }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear",  startTime: 1 }}
              style={{
                width: "3rem",
                height: "30rem",
                
                backgroundColor: "#ffffffff"
              }}
            >
            </motion.div>
        </Box>
          
    </Box>
  );
}

export default App;