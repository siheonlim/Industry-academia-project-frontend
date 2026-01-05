import React, { useEffect, useState, useRef, useMemo } from 'react';
import MainPresenter from './MainPresenter';
import getToday from '../../../../utils/date';
import 'leaflet-arrowheads';
import { useNavigate } from 'react-router-dom';

const MainContainer = () => {
    const [selectedTab, setSelectedTab] = useState('navigation');
    const [selectedRouteId, setSelectedRouteId] = useState(null);
    const [selectedWeatherRouteId, setSelectedWeatherRouteId] = useState(null);
    const [weatherData, setWeatherData] = useState(null);
    const [passengerData, setPassengerData] = useState(null);
    const [logEntries, setLogEntries] = useState([]);
    const [routeGeoJson, setRouteGeoJson] = useState(null);
    const [routeInfo, setRouteInfo] = useState(null);
    const [weatherOffset, setWeatherOffset] = useState(0);

    const [logTitle, setLogTitle] = useState('');
    const [logContent, setLogContent] = useState('');
    const [logRouteName, setLogRouteName] = useState('');

    const today = getToday();
    const mapRef = useRef(null);
    const polylineRef = useRef(null);

    const [adminId, setAdminId] = useState(null)

    const navigate = useNavigate();

    const routeOptions = useMemo(() => [
        { id: 1, label: '대한민국: 부산 → 일본: 하코다테' },
        { id: 2, label: '대한민국: 인천 → 중국: 텐진' },
        { id: 3, label: '대한민국: 여수 → 대한민국: 제주' },
        { id: 4, label: '대한민국: 포항 → 대한민국: 울릉도' },
        { id: 5, label: '대한민국: 부산 → 대한민국: 제주' },
        { id: 6, label: '대한민국: 부산 → 대만: 지룽' },
        { id: 7, label: '대한민국: 부산 → 중국: 상하이' },
        { id: 8, label: '대한민국: 부산 → 러시아: 블라디보스토크' },
        { id: 9, label: '대한민국: 부산 → 대만: 타이중' },
        { id: 10, label: '대한민국: 부산 → 일본: 쓰시마섬' },
        { id: 11, label: '대한민국: 부산 → 대만: 타이베이' },
        { id: 12, label: '대한민국: 부산 → 필리핀: 타클로반' },
        { id: 13, label: '대한민국: 부산 → 일본: 하카타' },
        { id: 14, label: '대한민국: 부산 → 일본: 시모노세키' },
    ], []);

    const fetchLogs = async () => {
        try {
            const res = await fetch('http://localhost:8000/logs');
            const data = await res.json();
            setLogEntries(data);
        } catch (error) {
            console.error('로그 목록 불러오기 실패:', error);
        }
    };

    const handleLogSubmitFromMain = async () => {

        const sessionKey = localStorage.getItem('session_key');
        // console.log(sessionKey)
        const adminId = localStorage.getItem('admin_id');
        console.log(localStorage)

        try {
            const response = await fetch('http://localhost:8000/logs/enroll', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${sessionKey}`,
                },
                body: JSON.stringify({
                    title: logTitle,
                    content: logContent,
                    route_name: logRouteName,
                    admin_id: parseInt(adminId),
                }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || '로그 등록 실패');

            alert('로그 등록 성공!');
            setLogTitle('');
            setLogContent('');
            setLogRouteName('');
            await fetchLogs();

        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    };

    // CSV 파일 업로드 및 데이터 전송 함수
    const handleCsvUpload = async (file) => {
        const adminId = localStorage.getItem('admin_id');
        if (!adminId) {
            alert('관리자 ID가 없습니다. 다시 로그인해주세요.');
            return;
        }

        // 파일이 선택되지 않았으면 함수 종료
        if (!file) {
            alert('CSV 파일을 선택해주세요.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('admin_id', adminId);

        try {
            const response = await fetch('http://localhost:8000/passenger/upload-csv', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || '파일 업로드 실패');
            }

            const result = await response.json();
            alert(result.message);

            // 데이터가 성공적으로 갱신되면, 승객 목록을 다시 불러옴
            if (result.status === 'success') {
                fetchPassengerData();
            }

        } catch (error) {
            console.error('업로드 중 오류 발생:', error);
            alert(`파일 업로드 중 오류가 발생했습니다: ${error.message}`);
        }
    };


    // 로그아웃 로직
    const handleLogout = async () => {
        const sessionKey = localStorage.getItem('session_key');

        if (!sessionKey) {
            alert('이미 로그아웃된 상태입니다.');
            return;
        }

        try {
            const response = await fetch('http://localhost:8000/user/logout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${sessionKey}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || '로그아웃 실패');
            }


            localStorage.removeItem('session_key');

            console.log('로그아웃 성공');
            alert('로그아웃되었습니다.');
            navigate('/');

        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    };

    const polylineCoords = useMemo(() => {
        return (
            routeGeoJson?.features?.[0]?.geometry?.coordinates?.map(
                ([lng, lat]) => [lat, lng]
            ) || []
        );
    }, [routeGeoJson]);


    const fetchPassengerData = async () => {
        try {
            const adminId = localStorage.getItem('admin_id'); // Get admin ID from local storage
            if (!adminId) {
                console.error('관리자 ID가 없습니다.');
                return;
            }

            // URL에 admin_id를 쿼리 파라미터로 추가
            const res = await fetch(`http://localhost:8000/passenger/?admin_id=${adminId}`);

            const data = await res.json();
            setPassengerData(data);
        } catch (error) {
            console.error('승객 데이터 불러오기 실패:', error);
        }
    };

    useEffect(() => {
        if (polylineRef.current && mapRef.current) {
            try {
                polylineRef.current.arrowheads({
                    size: '15px',
                    frequency: 'endonly',
                    yawn: 100,
                    fill: true,
                    stroke: true
                });
            } catch (error) {
                console.error('Arrowhead 적용 실패:', error);
            }
        }
    }, [polylineCoords]);

    useEffect(() => {
        if (selectedTab === 'weather') {
            if (weatherOffset === 0) {
                fetch(`http://localhost:8000/weather/route/${selectedWeatherRouteId}`)
                    .then(res => res.json())
                    .then(data => setWeatherData(data))
                    .catch(console.error);
            } else {
                fetch(`http://localhost:8000/weather/route/${selectedWeatherRouteId}/forecast?offset=${weatherOffset}`)
                    .then(res => res.json())
                    .then(data => setWeatherData(data))
                    .catch(console.error);
            }
        }

        if (selectedTab === 'passenger') {
            fetchPassengerData();
        }

        if (selectedTab === 'logs') {
            fetch('http://localhost:8000/logs')
                .then(res => res.json())
                .then(data => setLogEntries(data))
                .catch(console.error);
        }

        if (selectedTab === 'navigation' && selectedRouteId) {
            fetch(`http://localhost:8000/navigation/routes/${selectedRouteId}`)
                .then(res => res.json())
                .then(data => setRouteGeoJson(data))
                .catch(console.error);

            fetch(`http://localhost:8000/navigation/routes/${selectedRouteId}/info`)
                .then(res => res.json())
                .then(data => setRouteInfo({
                    routeId: data.route_id,
                    departure: data.departure,
                    arrival: data.arrival,
                    distance: data.distance,
                    durationFast: data.duration_fast,
                    durationCargo: data.duration_cargo,
                }))
                .catch(console.error);
        }
    }, [selectedTab, selectedRouteId, selectedWeatherRouteId, weatherOffset]);

    return (
        <MainPresenter
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            today={today}
            weatherData={weatherData}
            passengerData={passengerData}
            logEntries={logEntries}
            selectedRouteId={selectedRouteId}
            setSelectedRouteId={setSelectedRouteId}
            selectedWeatherRouteId={selectedWeatherRouteId}
            setSelectedWeatherRouteId={setSelectedWeatherRouteId}
            routeGeoJson={routeGeoJson}
            routeOptions={routeOptions}
            mapRef={mapRef}
            polylineRef={polylineRef}
            polylineCoords={polylineCoords}
            routeInfo={routeInfo}
            logTitle={logTitle}
            logContent={logContent}
            logRouteName={logRouteName}
            setLogTitle={setLogTitle}
            setLogContent={setLogContent}
            setLogRouteName={setLogRouteName}
            handleLogSubmitFromMain={handleLogSubmitFromMain}
            weatherOffset={weatherOffset}
            setWeatherOffset={setWeatherOffset}
            handleLogout={handleLogout}
            handleCsvUpload={handleCsvUpload}
        />
    );
};

export default MainContainer;
