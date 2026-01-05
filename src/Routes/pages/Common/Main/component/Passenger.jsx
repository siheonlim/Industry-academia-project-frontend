import React, { useState } from 'react';
import './Passenger.css';

const Passenger = ({ data, handleCsvUpload }) => {
    const [openIndex, setOpenIndex] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const toggle = (index) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };
    const handleUploadClick = () => {
        if (selectedFile) {
            handleCsvUpload(selectedFile); // 부모 컴포넌트의 함수 호출
        } else {
            alert('업로드할 파일을 선택하세요.');
        }
    };

    return (
        <div className="passenger-wrapper">
            <h2 className="passenger-title">승객 정보</h2>
            <div className="passenger-upload-container">
                <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                />
                <button onClick={handleUploadClick}>
                    CSV 업로드
                </button>
            </div>
            
            {/* 승객 데이터가 있을 때만 목록을 렌더링 */}
            {data?.length > 0 ? (
                <ul className="passenger-list">
                    {data.map((passenger, idx) => (
                        <li key={idx} className="passenger-item" onClick={() => toggle(idx)}>
                            <strong>{passenger.passenger_name}</strong>
                            {openIndex === idx && (
                                <div className="passenger-detail">
                                    <p><strong>성별:</strong> {passenger.gender}</p>
                                    <p><strong>생년월일:</strong> {passenger.birth}</p>
                                    <p><strong>연락처:</strong> {passenger.contact}</p>
                                    <p><strong>직업:</strong> {passenger.job}</p>
                                    {passenger.special_needs && <p><strong>질환이 있는 승객. 주의 요망</strong> {passenger.special_needs}</p>}
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                // 데이터가 없을 때 메시지 렌더링
                <p className="passenger-loading">승객 정보가 존재하지 않습니다.</p>
            )}
        </div>
    );
};

export default Passenger;