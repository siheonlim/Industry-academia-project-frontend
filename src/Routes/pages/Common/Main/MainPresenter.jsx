import React from 'react';
import './Main.css';
import Weather from './component/Weather';
import Passenger from './component/Passenger';
import Navigation from './component/Navigation';
import Logs from './component/Logs';

const MainPresenter = ({
    selectedTab,
    setSelectedTab,
    today,
    weatherData,
    passengerData,
    logEntries,
    selectedRouteId,
    setSelectedRouteId,
    selectedWeatherRouteId,
    setSelectedWeatherRouteId,
    routeGeoJson,
    routeOptions,
    mapRef,
    polylineRef,
    polylineCoords,
    routeInfo,
    logTitle,
    logContent,
    logRouteName,
    setLogTitle,
    setLogContent,
    setLogRouteName,
    handleLogSubmitFromMain,
    weatherOffset,
    setWeatherOffset,
    handleLogout,
    handleCsvUpload
}) => {
    return (
        <div className="main-wrapper">
            <header className="main-navbar">
                <div className="logo">선박 통합 운항 관리 시스템</div>
                <nav>
                    
                    <ul className="nav-tabs">
                        <li className={`nav-tab ${selectedTab === 'navigation' ? 'active' : ''}`} onClick={() => setSelectedTab('navigation')}>해양 네비게이션</li>
                        <li className={`nav-tab ${selectedTab === 'weather' ? 'active' : ''}`} onClick={() => setSelectedTab('weather')}>항로 날씨 정보</li>
                        <li className={`nav-tab ${selectedTab === 'passenger' ? 'active' : ''}`} onClick={() => setSelectedTab('passenger')}>탑승객 관리</li>
                        <li className={`nav-tab ${selectedTab === 'logs' ? 'active' : ''}`} onClick={() => setSelectedTab('logs')}>항로 이상 감지 로그</li>
                    </ul>
                </nav>
                <p className="main-description">오늘 날짜: {today}</p>
                <button className='logout-button' onClick={handleLogout}>로그아웃</button>
            </header>

            <main className="main-content">
                <section className="tab-content">
                    {selectedTab === 'weather' && (
                        <Weather
                            data={weatherData}
                            selectedWeatherRouteId={selectedWeatherRouteId}
                            setSelectedWeatherRouteId={setSelectedWeatherRouteId}
                            routeOptions={routeOptions}
                            weatherOffset={weatherOffset}
                            setWeatherOffset={setWeatherOffset}
                        />
                    )}
                    {selectedTab === 'passenger' && 
                        (<Passenger 
                            data={passengerData}
                            handleCsvUpload={handleCsvUpload}/>)}
                    {selectedTab === 'navigation' && (
                        <Navigation
                            selectedRouteId={selectedRouteId}
                            setSelectedRouteId={setSelectedRouteId}
                            routeGeoJson={routeGeoJson}
                            routeOptions={routeOptions}
                            mapRef={mapRef}
                            polylineRef={polylineRef}
                            polylineCoords={polylineCoords}
                            routeInfo={routeInfo}
                        />
                    )}
                    {selectedTab === 'logs' && <Logs
                        logEntries={logEntries}
                        logTitle={logTitle}
                        logContent={logContent}
                        logRouteName={logRouteName}
                        setLogTitle={setLogTitle}
                        setLogContent={setLogContent}
                        setLogRouteName={setLogRouteName}
                        handleLogSubmitFromMain={handleLogSubmitFromMain} />}
                </section>
            </main>

            <footer className="main-footer">
                <p>© 2025 선박 통합 운항 관리 시스템</p>
                <p>Dongseo University</p>
                <p>Cluster Industry-Academia Project</p>
            </footer>
        </div>
    );
};

export default MainPresenter;
