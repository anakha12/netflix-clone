import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const {id}=useParams();
  const navigate=useNavigate()
  const [apiData,setApiData]=useState({
    name:'',
    key:'',
    published_at:"",
    typeof:''
  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjODA3YzBjMjE2NGY4OGM3NjJjNmU5MTcxMmE5YjM4NiIsIm5iZiI6MTczODkxNTY3Mi4wNDMsInN1YiI6IjY3YTViZjU4NDcwYmI3NWZmMjY2ZmY3MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.dLDXdrv8WCVe6pNAeEMIi1T-kOG4Vt5wZ_KFEpSUuYA'
    }
  };
  useEffect(()=>{
    
      fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))
      .catch(err => console.error(err));
  },[])
  return (
    <div className='player'>
      <img src={back_arrow} alt="" onClick={()=>{navigate(-2)}}/>
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`}
      frameborder="0" width='90%' height='90%' title='trailer' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
