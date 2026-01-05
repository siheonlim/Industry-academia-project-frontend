import React, { useEffect, useRef, useState } from 'react';
import './Navigation.css';
import {
    MapContainer,
    TileLayer,
    Polyline,
    Marker,
    Tooltip,
    useMap,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-polylinedecorator';

const DirectionArrows = ({ coords }) => {
    const map = useMap();

    useEffect(() => {
        if (!coords || coords.length < 2) return;

        const decorator = L.polylineDecorator(coords, {
            patterns: [
                {
                    offset: 25,
                    repeat: 50,
                    symbol: L.Symbol.arrowHead({
                        pixelSize: 12,
                        polygon: false,
                        pathOptions: { stroke: true, color: 'red' },
                    }),
                },
            ],
        });

        decorator.addTo(map);

        return () => {
            map.removeLayer(decorator);
        };
    }, [coords, map]);

    return null;
};

const AnimatedShip = ({ coords }) => {
    const [position, setPosition] = useState(coords[0]);
    const indexRef = useRef(0);

    // Leaflet expects [lat, lng], ensure this order
    const fixedCoords = coords;

    useEffect(() => {
        if (!fixedCoords || fixedCoords.length < 2) return;

        const interval = setInterval(() => {
            indexRef.current = (indexRef.current + 1) % fixedCoords.length;
            setPosition(fixedCoords[indexRef.current]);
        }, 1500);

        return () => clearInterval(interval);
    }, [fixedCoords]);

    return (
        <>
            <Marker position={position} icon={L.divIcon({
                html: `<div style="font-size: 2rem; padding: 4px; border-radius: 8px;">🚢</div>`,
                className: '',
                iconSize: [32, 32],
                iconAnchor: [32, 32],
            })} />
        </>
    );
};

const Navigation = ({
    selectedRouteId,
    setSelectedRouteId,
    routeOptions,
    mapRef,
    polylineRef,
    polylineCoords,
    routeInfo,
}) => {
    return (
        <div className="navigation-wrapper">
            <h2 className="navigation-title">해양 네비게이션</h2>

            <div className="navigation-controls">
                <label htmlFor="routeSelect">항로 선택:</label>
                <select
                    id="routeSelect"
                    value={selectedRouteId || ''}
                    onChange={e => setSelectedRouteId(parseInt(e.target.value))}
                >
                    <option value="">항로를 선택하세요</option>
                    {routeOptions.map(route => (
                        <option key={route.id} value={route.id}>
                            {route.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="navigation-map">
                <MapContainer
                    center={[35, 129]}
                    zoom={6}
                    minZoom={3}
                    maxZoom={8}
                    style={{ height: '800px', width: '100%' }}
                    maxBoundsViscosity={1.0}
                    worldCopyJump={false}
                    maxBounds={[[-85, -180], [85, 180]]}
                    ref={mapRef}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution="&copy; OpenStreetMap contributors"
                        noWrap={true}
                    />
                    {polylineCoords.length > 0 && (
                        <>
                            <Polyline
                                positions={polylineCoords}
                                pathOptions={{
                                    color: '#FFC300',
                                    weight: 6,
                                    opacity: 0.9,
                                    dashArray: '10, 20',
                                }}
                                className="animated-dashed-line"
                                ref={polylineRef}
                            />
                            <DirectionArrows coords={polylineCoords} />
                            <Marker position={polylineCoords[0]}>
                                <Tooltip direction="top" offset={[0, -10]} permanent className="custom-tooltip departure-tooltip">
                                    출발지
                                </Tooltip>
                            </Marker>
                            <Marker position={polylineCoords[polylineCoords.length - 1]}>
                                <Tooltip direction="top" offset={[0, -10]} permanent className="custom-tooltip arrival-tooltip">
                                    도착지
                                </Tooltip>
                            </Marker>
                            <AnimatedShip coords={polylineCoords} />
                        </>
                    )}
                </MapContainer>
            </div>

            {routeInfo && (
                <div className="route-info-card">
                    <h3>상세 항로 정보</h3>
                    <ul>
                        <li><strong>출발지:</strong> {routeInfo.departure}</li>
                        <li><strong>도착지:</strong> {routeInfo.arrival}</li>
                        <li><strong>총 거리:</strong> {routeInfo.distance}</li>
                        <li><strong>고속선 소요 시간:</strong> {routeInfo.durationFast}</li>
                        <li><strong>화물선 소요 시간:</strong> {routeInfo.durationCargo}</li>
                        <li><strong>선택 항로 ID:</strong> {routeInfo.routeId}</li>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Navigation;