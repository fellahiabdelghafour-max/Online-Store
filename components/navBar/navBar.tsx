import { Box, Button, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, Stack, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import ModeButton from "../ModeButton/modeButton";
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

export default function Nav(){

    return(<Box
       sx={{
        width:'100vw',
        position:'fixed',
        zIndex:1,
        bgcolor:'background.blurBg'
       }}>
    <Box sx={{
        width:'90%',
        height:'60px',
        display:'flex',
        alignItems:'center',
        justifyContent:'space-between',
        flexDirection:'row',
        m:4,

    }}>
      
        <Stack spacing={1} direction={'row'}
               sx={{
                alignItems:'center',
                ':hover':{
                    cursor:'pointer'
                }
               }}>
             <Box sx={{
                 width:'20px',
                 height:'20px',
                 bgcolor:'#08489c',
             }}></Box>            
          <Typography 
              sx={{
                fontWeight:600,
                fontSize:'20px'
              }}>

             HOME
          </Typography>
         {
            [
               'shpe',
               'New Arrivals',
               'Brands'

            ].map((name,i)=>
            <Button
            key={i}
            sx={{
                color: "text.disabled",
                fontWeight: 600,
                position: "relative",
                overflow: "hidden",

                "&::after": {
                content: '""',
                position: "absolute",
                left: 0,
                bottom: 0,
                width: "100%",
                height: "3px",
                backgroundColor: "#08489c",

                transform: "scaleX(0)",
                transformOrigin: "left",
                transition: "transform .3s ease",
                },

                "&:hover": {
                color: "text.primary",
                },

                "&:hover::after": {
                transform: "scaleX(1)",
                },
            }}
            >
            {name}
            </Button>)
         }            
        </Stack>

        <FormControl
          sx={{
                color:'text.primary',
                width:'50%',
                position:'relative',
                borderRadius:'4px',
                ':after':{
                    content:'""',
                    position:'absolute',
                    height:'3px',
                    width:'100%',
                    left:1,
                    bottom:0,
                    background:"#08489c",
                    transform:'scaleX(0)',
                    transformOrigin: "left",
                    transition: "transform .6s ease",
                },
                '&:hover::after':{
                    transform:'scaleX(1)'
                },
                bgcolor:'background.paper'
               
          }}>
            <InputLabel htmlFor='Search-Input'sx={{
                color:'text.primary'
            }}>
                Search
                </InputLabel>
             <OutlinedInput
                
             id="Search-Input"
               startAdornment={<InputAdornment position="start">
                  <SearchIcon/>
               </InputAdornment>}
               label='Search'
             />
        </FormControl>

        <Stack spacing={1} direction={'row'}>
            <ModeButton/>
            <IconButton>
                <ShoppingCartOutlinedIcon/>
            </IconButton>
            <IconButton>
                <FavoriteBorderIcon/>
            </IconButton>
           <Button color="secondary" variant="contained"
              sx={{
                 color:"text.secondary"
              }}>
               SignOut
           </Button>
        </Stack>
       
    </Box>        
    </Box>
    
)
}