import React, { useState, useEffect } from 'react';
import HeadQuartersPresenter from './HeadQuartersPresenter';
import { useNavigate } from 'react-router-dom';

const HeadQuartersContainer = () => {
    const navigate = useNavigate();

    // 긴급 로그 등록용 상태
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [routeName, setRouteName] = useState('');

    // 관리자 등록용 상태
    const [newAdminName, setNewAdminName] = useState('');
    const [newAdminPassword, setNewAdminPassword] = useState('');

    // 선박 정보 상태
    const [ships, setShips] = useState([]);
    const [newShipName, setNewShipName] = useState('');
    const [newShipNo, setNewShipNo] = useState('');
    const [newShipAdminName, setNewShipAdminName] = useState('');


    // 선박 정보 가져오기
    useEffect(() => {
        const fetchShips = async () => {
            try {
                const response = await fetch('http://localhost:8000/ship/');
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || '선박 정보 불러오기 실패');

                const formatted = data.map(ship => ({
                    ...ship,
                    departure_status: ship.departure === 1 ? '출항' : '대기',
                }));

                setShips(formatted);
            } catch (error) {
                console.error('선박 정보 로드 실패:', error);
            }
        };

        fetchShips();
    }, []);

    const handleShipRegister = async () => {
        try {
            const response = await fetch('http://localhost:8000/ship/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ship_no: Number(newShipNo),
                    ship_name: newShipName,
                    admin_name: newShipAdminName,
                }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || '선박 등록 실패');

            alert('선박 등록 성공!');
            setNewShipName('');
            setNewShipNo('');
            setNewShipAdminName('');

            // ✅ 등록 후 선박 목록 다시 불러오기
            const res = await fetch('http://localhost:8000/ship/');
            const updated = await res.json();
            const formatted = updated.map(ship => ({
                ...ship,
                departure_status: ship.departure === 1 ? '출항' : '대기',
            }));
            setShips(formatted);
        } catch (error) {
            alert(error.message);
            console.error('선박 등록 오류:', error);
        }
    };


    const handleLogSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/logs/head', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    content,
                    route_name: routeName,
                    admin_id: 6, // 본부 관리자 ID
                }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || '로그 등록 실패');
            alert('로그 등록 성공!');
            setTitle(''); setContent(''); setRouteName('');
        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    };

    const handleAdminRegister = async () => {
        try {
            const response = await fetch('http://localhost:8000/user/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    admin_name: newAdminName,
                    password: newAdminPassword,
                }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || '관리자 등록 실패');
            alert('관리자 등록 성공!');
            setNewAdminName(''); setNewAdminPassword('');
        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    };

    return (
        <HeadQuartersPresenter
            title={title}
            content={content}
            routeName={routeName}
            setTitle={setTitle}
            setContent={setContent}
            setRouteName={setRouteName}
            handleLogSubmit={handleLogSubmit}
            newAdminName={newAdminName}
            newAdminPassword={newAdminPassword}
            setNewAdminName={setNewAdminName}
            setNewAdminPassword={setNewAdminPassword}
            handleAdminRegister={handleAdminRegister}
            navigate={navigate}
            ships={ships}
            newShipName={newShipName}
            newShipNo={newShipNo}
            newShipAdminName={newShipAdminName}
            setNewShipName={setNewShipName}
            setNewShipNo={setNewShipNo}
            setNewShipAdminName={setNewShipAdminName}
            handleShipRegister={handleShipRegister}
        />
    );
};

export default HeadQuartersContainer;
