import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: '',
    key: '',
    published_at: '',
    typeof: ''
  });

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, {
      method: 'GET',
      headers: {
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNzliYjhiNjFiNjdlMjJjZjMwZDY0N2I0MDU5NzYyMyIsIm5iZiI6MTc0OTU0OTY4My45MTY5OTk4LCJzdWIiOiI2ODQ4MDI3M2I2OGNiYTFhZmExZWFlZmUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MTmbbN-d1VsnrYHLbPXdAXt3DzSh80SsirAXHjWT70E',
        accept: 'application/json'
      }
    })
      .then(response => response.json())
      .then(data => {
        if (data.results && data.results.length > 0) {
          const video =
            data.results.find(
              v => v.site === 'YouTube' && v.type === 'Trailer'
            ) || data.results[0];

          setApiData({
            name: video.name,
            key: video.key,
            published_at: video.published_at || '',
            typeof: video.type
          });
        } else {
          console.warn('No video found');
          navigate(-1); // back to previous page
        }
      })
      .catch(error => {
        console.error('Error:', error);
        navigate(-1);
      });
  }, [id, navigate]);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="back" onClick={() => navigate('/')} />
      {apiData.key && (
        <iframe
          width="90%"
          height="90%"
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title="Trailer"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      )}
      <div className="player-info">
        <p>{apiData.published_at}</p>
        <p>{apiData.name}</p>
        <p>{apiData.typeof}</p>
      </div>
    </div>
  );
};

export default Player;
