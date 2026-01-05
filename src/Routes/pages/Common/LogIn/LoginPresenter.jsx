import React from 'react';
import './LogIn.css';

const LoginPresenter = ({
    adminName,
    password,
    headPassword,
    setAdminName,
    setPassword,
    setHeadPassword,
    handleAdminLogin,
    handleHeadLogin
}) => {
    return (
        <div>
            <div className="login-wrapper">
                <h2>관리자 로그인</h2>
                Name<input
                    type="text"
                    placeholder="Name"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                />
                PW<input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={handleAdminLogin}>로그인</button>
            </div>

            <div className="login-wrapper">
                <h2>본부 로그인</h2>
                HeadQuarters PW <input
                    type="password"
                    placeholder="Password"
                    value={headPassword}
                    onChange={(e) => setHeadPassword(e.target.value)}
                />
                <button onClick={handleHeadLogin}>로그인</button>
            </div>
        </div>
    );
};

export default LoginPresenter;
