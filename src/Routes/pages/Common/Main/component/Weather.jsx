import React from 'react';
import './Weather.css';

const Weather = ({ data, selectedWeatherRouteId, setSelectedWeatherRouteId, routeOptions, weatherOffset,
    setWeatherOffset }) => {
    if (!data) return <p className="weather-loading">날씨 정보를 불러오는 중입니다...</p>;

    return (
        <div className="weather-wrapper">
            <h2 className="weather-title">실시간 항로 날씨 정보</h2>

            <div className="weather-select">
                <div className="weather-offset-control">
                    <p>최대 3일 간격 날씨 조회 가능합니다.</p>
                    <button onClick={() => setWeatherOffset((prev) => prev - 12)}>- 12Hours</button>
                    <button onClick={() => setWeatherOffset((prev) => prev - 8)}>- 8Hours</button>
                    <button onClick={() => setWeatherOffset((prev) => prev - 4)}>- 4Hours</button>
                    <span style={{ margin: '0 10px' }}>{weatherOffset}Hours</span>
                    <button onClick={() => setWeatherOffset((prev) => prev + 4)}>+ 4Hours</button>
                    <button onClick={() => setWeatherOffset((prev) => prev + 8)}>+ 8Hours</button>
                    <button onClick={() => setWeatherOffset((prev) => prev + 12)}>+ 12Hours</button>
                </div>
                <label htmlFor="route">항로 선택: </label>


                <select
                    id="route"
                    value={selectedWeatherRouteId || ''}
                    onChange={(e) => setSelectedWeatherRouteId(Number(e.target.value))}
                >
                    <option value="" disabled>항로를 선택하세요</option>
                    {routeOptions.map((route) => (
                        <option key={route.id} value={route.id}>{route.label}</option>
                    ))}
                </select>
            </div>

            {(!data.weather || data.weather.length === 0) ? (
                <p>해당 항로에 대한 날씨 정보가 없습니다.</p>
            ) : (
                <div className="weather-route-list">
                    {data.weather.map((point, index) => (
                        <div className="weather-box" key={index}>
                            <p>위치: 위도 {point.latitude}, 경도 {point.longitude}</p>
                            <p>시각: {point?.location?.localtime || '정보 없음'}</p>
                            <p>기온: {point?.current?.temp_c != null ? `${point.current.temp_c} °C` : '정보 없음'}</p>
                            <p>풍속: {point?.current?.wind_kph != null ? `${point.current.wind_kph} km/h` : '정보 없음'}</p>
                            <p>상태: {point?.current?.condition?.text || '정보 없음'}</p>
                            {point?.is_danger && <p className="weather-danger">⚠️ 운항 주의 필요 (강풍 등 위험)</p>}
                            {point?.current?.condition?.icon && (
                                <img src={point.current.condition.icon} alt="날씨 아이콘" />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Weather;
