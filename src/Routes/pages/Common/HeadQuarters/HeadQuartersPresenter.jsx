import React from 'react';
import './HeadQuarters.css';

const HeadQuartersPresenter = ({
    title,
    content,
    routeName,
    setTitle,
    setContent,
    setRouteName,
    handleLogSubmit,
    newAdminName,
    newAdminPassword,
    setNewAdminName,
    setNewAdminPassword,
    handleAdminRegister,
    navigate,
    ships,
    newShipName,
    newShipNo,
    newShipAdminName,
    setNewShipName,
    setNewShipNo,
    setNewShipAdminName,
    handleShipRegister
}) => {
    return (
        <div className="headquarters-container">
            <header className="page-header">
                <h1> 선박 통합 운항 관리 본부</h1>
                <p>본 페이지는 선박과 관리자 정보를 통합적으로 관리하고 운항 상태를 실시간으로 모니터링합니다.</p>
            </header>

            <div className="headquarters-grid">
                {/* 관리자 등록 */}
                <div className="form-card">
                    <h2> 관리자 등록</h2>
                    <div className="form-group">
                        <label>관리자명</label>
                        <input
                            type="text"
                            value={newAdminName}
                            onChange={(e) => setNewAdminName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>비밀번호</label>
                        <input
                            type="password"
                            value={newAdminPassword}
                            onChange={(e) => setNewAdminPassword(e.target.value)}
                        />
                    </div>
                    <button className="submit-btn" onClick={handleAdminRegister}>등록</button>
                </div>

                {/* 선박 등록 */}
                <div className="form-card">
                    <h2> 선박 등록</h2>
                    <div className="form-group">
                        <label>선박 이름</label>
                        <input
                            type="text"
                            value={newShipName}
                            onChange={(e) => setNewShipName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>선박 번호</label>
                        <input
                            type="text"
                            value={newShipNo}
                            onChange={(e) => setNewShipNo(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>담당자명</label>
                        <input
                            type="text"
                            value={newShipAdminName}
                            onChange={(e) => setNewShipAdminName(e.target.value)}
                        />
                    </div>
                    <button className="submit-btn" onClick={handleShipRegister}>등록</button>
                </div>

                {/* 긴급 로그 등록 */}
                <div className="form-card">
                    <h2> 긴급 로그 등록</h2>
                    <div className="form-group">
                        <label>로그 제목</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>로그 내용</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>항로</label>
                        <input
                            type="text"
                            value={routeName}
                            onChange={(e) => setRouteName(e.target.value)}
                        />
                    </div>
                    <button className="submit-btn" onClick={handleLogSubmit}>등록</button>
                </div>

                {/* 선박 정보 */}
                <div className="form-card ship-section">
                    <h2 className="ship-title"> 선박 정보</h2>
                    {ships.length === 0 ? (
                        <p className="empty-text">선박 정보가 없습니다.</p>
                    ) : (
                        <ul className="ship-list">
                            {ships.map(ship => (
                                <li key={ship.id} className="ship-item">
                                    <p><strong>{ship.ship_name}</strong> (#{ship.ship_no})</p>
                                    <p>상태: <span className={`status-tag ${ship.departure_status === '출항' ? 'departing' : 'waiting'}`}>{ship.departure_status}</span></p>
                                    <p>담당 관리자: {ship.admin_name ?? '미지정'}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HeadQuartersPresenter;
