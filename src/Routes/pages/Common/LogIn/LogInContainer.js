import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginPresenter from './LoginPresenter';

const LoginContainer = () => {
    const [adminName, setAdminName] = useState('');
    const [password, setPassword] = useState('');
    const [headPassword, setHeadPassword] = useState('');
    const navigate = useNavigate();

const handleAdminLogin = async () => {
    try {
        const response = await fetch('http://localhost:8000/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                admin_name: adminName,
                password: password,
            }),
        });
        // 1. 응답 상태 코드만으로 성공/실패 판단
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || '로그인 실패');
        }

        // 2. 응답 데이터에서 세션 키 추출
        const data = await response.json();
        console.log("관리자 아이디 확인",data)
        const sessionKey = data.session_key;
        const adminId = data.admin_id;

        // 3. 세션 키를 로컬 스토리지에 저장
        localStorage.setItem('session_key', sessionKey);
        localStorage.setItem('admin_id', adminId);

        console.log('관리자 로그인 성공. 세션 키:', sessionKey);
        alert('관리자 로그인 성공');
        navigate('/main');

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
};

    const handleHeadLogin = async () => {
        try {
            const response = await fetch('http://localhost:8000/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    admin_name: 'headquarters',
                    password: headPassword,
                }),
            });

            const data = await response.json();

            // if (!response.ok || !data.success) {
            //     throw new Error(data.message || '로그인 실패');
            // }

            console.log('본부 로그인 성공:', data);
            alert('본부 로그인 성공');
            navigate('/head');
        } catch (error) {
            alert(error.message);
            console.error(error);
        }
    };

    return (
        <LoginPresenter
            adminName={adminName}
            password={password}
            headPassword={headPassword}
            setAdminName={setAdminName}
            setPassword={setPassword}
            setHeadPassword={setHeadPassword}
            handleAdminLogin={handleAdminLogin}
            handleHeadLogin={handleHeadLogin}
        />
    );
};

export default LoginContainer;
