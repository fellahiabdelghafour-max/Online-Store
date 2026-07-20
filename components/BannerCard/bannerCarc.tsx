'use client'
import { Box, Button, Card, IconButton, Stack, Typography } from "@mui/material";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import useBannerCard from "../../hook/bannerCardTranslate/useBannerCard";

const Banners=[
   {id:0,title:'Next-Gen Audio Redefined',desc:'Studio-quality sound. 40hr battery. Zero compromise.',ButtonText:'shop Electronics',image:'/Electronics.jpg'},
   {id:1,title:'The New Essentials Edit',desc:'Precision-engineered for modern living.',ButtonText:'Explore Fashions',image:'/Fashion.jpg'},
]
export default function BannerCard() {
    const [prev,next,currentIndex,transition,handleTransitionEnd] =useBannerCard();

    const FakeBanners=[
        Banners[Banners.length-1],
        ...Banners,
        Banners[0]
    ]

  return (
    <Box
      sx={{
    position: "relative",
    overflow: "hidden",
      }}>
    <Box
  sx={{
    width: "100vw",
    height: "100vh",
    transform: `translateX(${-(currentIndex * 100)}%)`,
    transition:transition?'transform .5s ease':'none',
     display:'flex',

  }}
>
      {FakeBanners.map((Banner,i) => (
        <Card
          key={i}
          onTransitionEnd={handleTransitionEnd}
            sx={{
                width: "100vw",
                height: "100vh",
                backgroundImage: `url(${Banner.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                flexShrink:0,
                position:'relative'

            }}
        >
            <Stack direction={'column'}
                spacing={4}
                sx={{
                    transform:'translate(25%,150%)',
                    }}>
                 <Typography variant="h3" >
                      {Banner.title}
                 </Typography>
                 <Typography variant="h6" >
                    {Banner.desc}
                 </Typography>
                 <Button color="primary" variant="contained" 
                 sx={{maxWidth:'300px',
                 height:'50px',
                 color:'text.secondary'}}>
                    {Banner.ButtonText}
                    <ArrowForwardIcon/>
                 </Button>
            </Stack>
            <IconButton
            onClick={prev}
               sx={{
                position:'absolute',
                left:80,
                top:'50%',
                color:'black',
                backdropFilter:'blur(10px)',
                height:'60px',
                width:'60px',
                bgcolor:'#ffffff0e'
               }}>
                <ArrowBackIosIcon/>
            </IconButton>
            <IconButton
            onClick={next}
               sx={{
                position:'absolute',
                right:80,
                top:'50%',
                color:'black',
                backdropFilter:'blur(10px)',
                height:'60px',
                width:'60px',
                bgcolor:'#ffffff0e'
               }}>
                <ArrowForwardIosIcon/>
            </IconButton>
        </Card>
      ))}
    </Box>        
    </Box>

  )
}