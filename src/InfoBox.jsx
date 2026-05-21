
import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox ({ info }) {
    const INIT_URL = "https://images.unsplash.com/photo-1656772325658-ff0f8ea02a34?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjcyfHxkdXN0eSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"
    
    const HOT_URL = "https://plus.unsplash.com/premium_photo-1714923303591-3b262dd1864f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTYyfHxob3QlMjB3ZWF0aGVyJTIwaW1hZ2VzfGVufDB8fDB8fHww";
    const COLD_URL = "https://images.unsplash.com/photo-1610216733398-4734bb4e04aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGNvbGQlMjB3ZWF0aGVyJTIwaW1hZ2VzfGVufDB8fDB8fHww";
    const RAIN_URL = "https://images.unsplash.com/photo-1542308716-0d8306ad1c08?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fHJhaW4lMjB3ZWF0aGVyJTIwaW1hZ2VzfGVufDB8fDB8fHww";

    return (
        <div className="InfoBox">
            
            <div className="cardInfo">
              <Card sx={{ maxWidth: 345 }}>
               <CardMedia
                 sx={{ height: 140 }}
                 image= {
                    info.humidity > 80
                    ? RAIN_URL
                    : info.temp > 15
                    ? HOT_URL
                    : COLD_URL
                 }
                 title="green iguana"
                 />
                 <CardContent>
                 <Typography gutterBottom variant="h5" component="div">
                    {info.city}{
                    info.humidity > 80
                    ? <ThunderstormIcon/>
                    : info.temp > 15
                    ? <SunnyIcon/>
                    : <AcUnitIcon/>
                 }
                 </Typography>
                 <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                   <p>Temperature = {info.temp}&deg;C</p>
                   <p>Humidity = {info.humidity}</p>
                   <p>Min Temp= {info.tempMin}&deg;C</p>
                   <p>Max Temp= {info.tempMax}&deg;C</p>
                   <p>The Weather can be described as {info.weather}  and Feels-like {info.feelsLike}&deg;C</p>
                 </Typography>
                 </CardContent>
      
              </Card>
            </div>
        </div>
    )
}