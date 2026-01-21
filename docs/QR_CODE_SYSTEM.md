# QR CODE SYSTEM - Hệ Thống Quét Mã QR Chi Tiết

## 📋 Mục Lục
1. [Tổng Quan Hệ Thống](#tổng-quan-hệ-thống)
2. [Frontend Implementation](#frontend-implementation)
3. [Backend Implementation](#backend-implementation)
4. [Deep Link System](#deep-link-system)
5. [Camera Integration](#camera-integration)
6. [Testing & Security](#testing--security)

---

## 🎯 Tổng Quan Hệ Thống

### Luồng Hoạt Động

```
User tạo event → Backend tạo shortCode → Generate QR code
                                              ↓
                              Hiển thị QR code + link trên EventShareScreen
                                              ↓
                              User khác quét QR code
                                              ↓
                    ┌─────────────────────────┴─────────────────────────┐
                    ↓                                                   ↓
        Quét bằng camera thường                          Quét trong app joySnap
                    ↓                                                   ↓
        Mở link trong browser                            Deep link → Mở app ngay
                    ↓                                                   ↓
        Hiển thị event page                              Navigate vào event detail
```

### QR Code Format
```
Link trong QR code: https://appjoysnap.com/gh/{shortCode}

Ví dụ: https://appjoysnap.com/gh/ghashajds

- gh = viết tắt của "go here" hoặc "guest here"
- shortCode = mã ngắn gọn được generate từ eventId
```

---

## 🎨 Frontend Implementation

### 1. QR Code Generation (Client-side)

#### Option A: Sử dụng API Public (Hiện tại - Đơn giản nhất)

```javascript
// EventShareScreen.jsx
const generateQRCode = (eventLink) => {
    const fullLink = `https://${eventLink}`;
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(fullLink)}`;
    return qrApiUrl;
};

// Ưu điểm:
// - Không cần cài library
// - Load nhanh, không tốn bundle size
// - Dễ implement

// Nhược điểm:
// - Phụ thuộc vào API bên thứ 3
// - Cần internet để load QR code
```

#### Option B: Generate QR Code Locally (Nên dùng cho Production)

```bash
# Cài đặt library
npm install qrcode
```

```javascript
// utils/qrCodeGenerator.js
import QRCode from 'qrcode';

/**
 * Generate QR code từ URL
 * @param {string} url - URL cần chuyển thành QR code
 * @param {object} options - Tuỳ chọn (size, color, error correction level)
 * @returns {Promise<string>} - Data URL của QR code image
 */
export const generateQRCode = async (url, options = {}) => {
    try {
        const qrCodeDataURL = await QRCode.toDataURL(url, {
            width: options.width || 300,
            margin: options.margin || 2,
            color: {
                dark: options.darkColor || '#000000',
                light: options.lightColor || '#FFFFFF'
            },
            errorCorrectionLevel: options.errorLevel || 'M' // L, M, Q, H
        });
        return qrCodeDataURL;
    } catch (error) {
        console.error('Error generating QR code:', error);
        throw error;
    }
};

// Error Correction Levels:
// L (Low): ~7% recovery capability
// M (Medium): ~15% recovery capability (Nên dùng)
// Q (Quartile): ~25% recovery capability
// H (High): ~30% recovery capability
```

```javascript
// EventShareScreen.jsx - Updated với local generation
import { generateQRCode } from '../utils/qrCodeGenerator';

const EventShareScreen = ({ eventData, onBack, onComplete }) => {
    const [qrCodeUrl, setQrCodeUrl] = useState('');
    const [loading, setLoading] = useState(true);

    const eventLink = eventData?.shortCode
        ? `appjoysnap.com/gh/${eventData.shortCode}`
        : `appjoysnap.com/gh/ghashajds`;

    useEffect(() => {
        const generateQR = async () => {
            try {
                setLoading(true);
                const fullLink = `https://${eventLink}`;
                const qrDataURL = await generateQRCode(fullLink, {
                    width: 300,
                    errorLevel: 'M'
                });
                setQrCodeUrl(qrDataURL);
            } catch (error) {
                console.error('Failed to generate QR code:', error);
                // Fallback to API
                const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`https://${eventLink}`)}`;
                setQrCodeUrl(qrApiUrl);
            } finally {
                setLoading(false);
            }
        };

        generateQR();
    }, [eventLink]);

    // ... rest of component
};
```

#### Option C: Customized QR Code với Logo (Advanced)

```bash
npm install qrcode.react
```

```javascript
// components/CustomQRCode.jsx
import { QRCodeSVG } from 'qrcode.react';

const CustomQRCode = ({ value, size = 300, logo }) => {
    return (
        <div className="relative inline-block">
            <QRCodeSVG
                value={value}
                size={size}
                level="H" // High error correction để logo không làm hỏng QR
                includeMargin={true}
                bgColor="#ffffff"
                fgColor="#000000"
            />
            {logo && (
                <div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-2"
                    style={{ width: size * 0.2, height: size * 0.2 }}
                >
                    <img
                        src={logo}
                        alt="Logo"
                        className="w-full h-full object-contain"
                    />
                </div>
            )}
        </div>
    );
};

// Sử dụng:
<CustomQRCode
    value={`https://appjoysnap.com/gh/${shortCode}`}
    size={300}
    logo="/joysnap-logo.png"
/>
```

### 2. QR Scanner Implementation

#### Cài đặt Library quét QR

```bash
npm install react-qr-scanner
# hoặc
npm install html5-qrcode
# hoặc (Modern & Lightweight)
npm install @yudiel/react-qr-scanner
```

#### QR Scanner Component

```javascript
// components/QRScanner.jsx
import React, { useState } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { X, Flashlight } from 'lucide-react';

/**
 * QRScanner Component
 *
 * Quét QR code sử dụng camera của điện thoại
 * Tự động detect và redirect vào event
 *
 * Props:
 * - onScan: callback khi quét thành công (url)
 * - onClose: callback khi đóng scanner
 */
const QRScanner = ({ onScan, onClose }) => {
    const [error, setError] = useState('');
    const [torchEnabled, setTorchEnabled] = useState(false);

    const handleScan = (result) => {
        if (result && result.length > 0) {
            const scannedData = result[0].rawValue;
            console.log('QR Scanned:', scannedData);

            // Validate URL format
            if (scannedData.includes('appjoysnap.com/gh/')) {
                onScan(scannedData);
            } else {
                setError('QR code không hợp lệ. Vui lòng quét mã QR của joySnap event.');
                setTimeout(() => setError(''), 3000);
            }
        }
    };

    const handleError = (error) => {
        console.error('QR Scanner Error:', error);
        if (error.name === 'NotAllowedError') {
            setError('Vui lòng cho phép truy cập camera để quét mã QR');
        } else if (error.name === 'NotFoundError') {
            setError('Không tìm thấy camera trên thiết bị');
        } else {
            setError('Lỗi khi truy cập camera. Vui lòng thử lại.');
        }
    };

    const toggleTorch = () => {
        setTorchEnabled(!torchEnabled);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black">
            {/* Header */}
            <div
                className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent"
                style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
                <div className="flex items-center justify-between px-4 py-4">
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                    <h2 className="text-white font-bold text-lg">Quét Mã QR</h2>
                    <button
                        onClick={toggleTorch}
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            torchEnabled ? 'bg-yellow-500' : 'bg-white/20 backdrop-blur-sm'
                        }`}
                    >
                        <Flashlight className={`w-5 h-5 ${torchEnabled ? 'text-black' : 'text-white'}`} />
                    </button>
                </div>
            </div>

            {/* Scanner */}
            <Scanner
                onScan={handleScan}
                onError={handleError}
                constraints={{
                    facingMode: 'environment', // Camera sau
                    aspectRatio: 1
                }}
                styles={{
                    container: {
                        width: '100%',
                        height: '100%',
                        position: 'relative'
                    },
                    video: {
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }
                }}
            />

            {/* Scanning Frame Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-64 h-64">
                    {/* Corner borders */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white rounded-tl-2xl"></div>
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-white rounded-tr-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-white rounded-bl-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white rounded-br-2xl"></div>

                    {/* Scanning line animation */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-scan"></div>
                    </div>
                </div>
            </div>

            {/* Instruction Text */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent pb-safe">
                <div className="text-center px-4 py-6">
                    <p className="text-white text-lg font-medium mb-2">
                        Đưa mã QR vào giữa khung
                    </p>
                    <p className="text-white/70 text-sm">
                        Mã QR sẽ được quét tự động
                    </p>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="absolute top-24 left-4 right-4 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg z-20">
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}
        </div>
    );
};

export default QRScanner;
```

#### Thêm animation cho scanning line

```css
/* tailwind.config.js hoặc globals.css */
@keyframes scan {
    0% {
        transform: translateY(-100%);
    }
    100% {
        transform: translateY(400%);
    }
}

.animate-scan {
    animation: scan 2s ease-in-out infinite;
}
```

#### Tích hợp QR Scanner vào App

```javascript
// HomeScreen.jsx - Thêm button để mở scanner
import { QrCode } from 'lucide-react';
import QRScanner from './QRScanner';

const HomeScreen = ({ onEventClick, onCreateEvent }) => {
    const [showScanner, setShowScanner] = useState(false);

    const handleQRScan = (scannedUrl) => {
        // Parse URL để lấy shortCode
        // Format: https://appjoysnap.com/gh/{shortCode}
        const match = scannedUrl.match(/\/gh\/([a-zA-Z0-9]+)/);
        if (match && match[1]) {
            const shortCode = match[1];
            console.log('Scanned shortCode:', shortCode);

            // Close scanner
            setShowScanner(false);

            // Navigate to event (cần fetch event từ shortCode)
            handleNavigateToEventByShortCode(shortCode);
        }
    };

    const handleNavigateToEventByShortCode = async (shortCode) => {
        try {
            // Call API để lấy event data từ shortCode
            const response = await fetch(`/api/events/by-shortcode/${shortCode}`);
            const eventData = await response.json();

            if (eventData) {
                onEventClick(eventData);
            } else {
                alert('Không tìm thấy event này');
            }
        } catch (error) {
            console.error('Error fetching event:', error);
            alert('Có lỗi xảy ra. Vui lòng thử lại.');
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header với QR scan button */}
            <header className="sticky top-0 bg-white border-b border-gray-100 z-40">
                <div className="flex items-center justify-between px-4 py-3">
                    <h1 className="text-xl font-bold">joySnap</h1>
                    <button
                        onClick={() => setShowScanner(true)}
                        className="w-10 h-10 rounded-full bg-[#ff5722] flex items-center justify-center"
                    >
                        <QrCode className="w-5 h-5 text-white" />
                    </button>
                </div>
            </header>

            {/* Rest of HomeScreen content */}
            {/* ... */}

            {/* QR Scanner Modal */}
            {showScanner && (
                <QRScanner
                    onScan={handleQRScan}
                    onClose={() => setShowScanner(false)}
                />
            )}
        </div>
    );
};
```

---

## 🔧 Backend Implementation

### 1. Database Schema

```sql
-- events table
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    short_code VARCHAR(20) UNIQUE NOT NULL,
    cover_image_url TEXT,
    location VARCHAR(255),
    creator_id UUID REFERENCES users(id),
    is_public BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Indexes
    INDEX idx_short_code (short_code),
    INDEX idx_creator_id (creator_id),
    INDEX idx_created_at (created_at)
);

-- event_access_logs (Track QR code scans)
CREATE TABLE event_access_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) NULL, -- NULL nếu guest
    access_method VARCHAR(50), -- 'qr_scan', 'direct_link', 'in_app'
    ip_address VARCHAR(45),
    user_agent TEXT,
    accessed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_event_id (event_id),
    INDEX idx_accessed_at (accessed_at)
);
```

### 2. Short Code Generation (Node.js)

```javascript
// utils/shortCodeGenerator.js

/**
 * Generate short code từ UUID hoặc số
 * Sử dụng base62 encoding (a-z, A-Z, 0-9)
 *
 * @param {string} input - UUID hoặc số cần encode
 * @param {number} length - Độ dài mong muốn (default: 8)
 * @returns {string} - Short code
 */

const crypto = require('crypto');

const CHARSET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BASE = CHARSET.length; // 62

/**
 * Encode số thành base62 string
 */
function encodeBase62(num) {
    if (num === 0) return CHARSET[0];

    let encoded = '';
    while (num > 0) {
        encoded = CHARSET[num % BASE] + encoded;
        num = Math.floor(num / BASE);
    }
    return encoded;
}

/**
 * Decode base62 string về số
 */
function decodeBase62(str) {
    let decoded = 0;
    for (let i = 0; i < str.length; i++) {
        decoded = decoded * BASE + CHARSET.indexOf(str[i]);
    }
    return decoded;
}

/**
 * Generate short code từ UUID
 * Sử dụng hash để tạo code ngắn gọn và unique
 */
function generateShortCode(uuid, length = 8) {
    // Remove dashes từ UUID
    const cleanUuid = uuid.replace(/-/g, '');

    // Hash UUID bằng SHA-256
    const hash = crypto
        .createHash('sha256')
        .update(cleanUuid)
        .digest('hex');

    // Convert hex hash thành số
    // Lấy 12 ký tự đầu (48 bits) để tránh số quá lớn
    const hashNumber = parseInt(hash.substring(0, 12), 16);

    // Encode thành base62
    let shortCode = encodeBase62(hashNumber);

    // Đảm bảo độ dài cố định
    if (shortCode.length < length) {
        shortCode = shortCode.padStart(length, CHARSET[0]);
    } else if (shortCode.length > length) {
        shortCode = shortCode.substring(0, length);
    }

    return shortCode;
}

/**
 * Generate random short code (fallback)
 */
function generateRandomShortCode(length = 8) {
    let code = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * BASE);
        code += CHARSET[randomIndex];
    }
    return code;
}

/**
 * Validate short code format
 */
function isValidShortCode(code) {
    const regex = /^[a-zA-Z0-9]{6,20}$/;
    return regex.test(code);
}

module.exports = {
    generateShortCode,
    generateRandomShortCode,
    isValidShortCode,
    encodeBase62,
    decodeBase62
};
```

### 3. API Endpoints

```javascript
// routes/events.js
const express = require('express');
const router = express.Router();
const { generateShortCode, isValidShortCode } = require('../utils/shortCodeGenerator');
const { authenticateUser } = require('../middleware/auth');
const db = require('../db');

/**
 * POST /api/events
 * Tạo event mới và generate short code
 */
router.post('/', authenticateUser, async (req, res) => {
    try {
        const { title, description, coverImageUrl, location, isPublic } = req.body;
        const userId = req.user.id;

        // Generate UUID cho event
        const eventId = crypto.randomUUID();

        // Generate short code từ eventId
        let shortCode = generateShortCode(eventId);

        // Check xem short code đã tồn tại chưa (very rare collision)
        let codeExists = await db.query(
            'SELECT id FROM events WHERE short_code = $1',
            [shortCode]
        );

        // Nếu trùng, generate lại với random
        let attempts = 0;
        while (codeExists.rows.length > 0 && attempts < 5) {
            shortCode = generateRandomShortCode(8);
            codeExists = await db.query(
                'SELECT id FROM events WHERE short_code = $1',
                [shortCode]
            );
            attempts++;
        }

        if (codeExists.rows.length > 0) {
            return res.status(500).json({ error: 'Failed to generate unique short code' });
        }

        // Insert event vào database
        const result = await db.query(
            `INSERT INTO events
            (id, title, description, short_code, cover_image_url, location, creator_id, is_public)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`,
            [eventId, title, description, shortCode, coverImageUrl, location, userId, isPublic]
        );

        const event = result.rows[0];

        res.status(201).json({
            success: true,
            event: {
                id: event.id,
                title: event.title,
                description: event.description,
                shortCode: event.short_code,
                shareUrl: `https://appjoysnap.com/gh/${event.short_code}`,
                coverImageUrl: event.cover_image_url,
                location: event.location,
                isPublic: event.is_public,
                createdAt: event.created_at
            }
        });

    } catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

/**
 * GET /api/events/by-shortcode/:shortCode
 * Lấy event data từ short code (dùng khi quét QR)
 */
router.get('/by-shortcode/:shortCode', async (req, res) => {
    try {
        const { shortCode } = req.params;

        // Validate short code format
        if (!isValidShortCode(shortCode)) {
            return res.status(400).json({ error: 'Invalid short code format' });
        }

        // Query event từ database
        const result = await db.query(
            `SELECT e.*, u.name as creator_name, u.avatar_url as creator_avatar
            FROM events e
            LEFT JOIN users u ON e.creator_id = u.id
            WHERE e.short_code = $1 AND e.is_public = true`,
            [shortCode]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Event not found' });
        }

        const event = result.rows[0];

        // Log access (tracking)
        const ipAddress = req.ip || req.connection.remoteAddress;
        const userAgent = req.headers['user-agent'];
        const userId = req.user ? req.user.id : null;

        await db.query(
            `INSERT INTO event_access_logs
            (event_id, user_id, access_method, ip_address, user_agent)
            VALUES ($1, $2, $3, $4, $5)`,
            [event.id, userId, 'qr_scan', ipAddress, userAgent]
        );

        res.json({
            success: true,
            event: {
                id: event.id,
                title: event.title,
                description: event.description,
                shortCode: event.short_code,
                coverImageUrl: event.cover_image_url,
                location: event.location,
                creator: {
                    name: event.creator_name,
                    avatar: event.creator_avatar
                },
                createdAt: event.created_at
            }
        });

    } catch (error) {
        console.error('Error fetching event by short code:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

/**
 * GET /api/events/:eventId/stats
 * Xem thống kê lượt quét QR code của event
 */
router.get('/:eventId/stats', authenticateUser, async (req, res) => {
    try {
        const { eventId } = req.params;
        const userId = req.user.id;

        // Check ownership
        const eventCheck = await db.query(
            'SELECT creator_id FROM events WHERE id = $1',
            [eventId]
        );

        if (eventCheck.rows.length === 0) {
            return res.status(404).json({ error: 'Event not found' });
        }

        if (eventCheck.rows[0].creator_id !== userId) {
            return res.status(403).json({ error: 'Access denied' });
        }

        // Get stats
        const statsResult = await db.query(
            `SELECT
                COUNT(*) as total_scans,
                COUNT(DISTINCT user_id) as unique_users,
                COUNT(DISTINCT ip_address) as unique_ips,
                COUNT(CASE WHEN access_method = 'qr_scan' THEN 1 END) as qr_scans,
                COUNT(CASE WHEN access_method = 'direct_link' THEN 1 END) as link_clicks,
                DATE_TRUNC('day', accessed_at) as date
            FROM event_access_logs
            WHERE event_id = $1
            GROUP BY DATE_TRUNC('day', accessed_at)
            ORDER BY date DESC
            LIMIT 30`,
            [eventId]
        );

        res.json({
            success: true,
            stats: statsResult.rows
        });

    } catch (error) {
        console.error('Error fetching event stats:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
```

---

## 📱 Deep Link System

Deep link cho phép mở app trực tiếp từ link thay vì mở browser.

### 1. iOS Universal Links Configuration

```json
// public/.well-known/apple-app-site-association
{
    "applinks": {
        "apps": [],
        "details": [
            {
                "appID": "TEAM_ID.com.joysnap.app",
                "paths": [
                    "/gh/*",
                    "/event/*"
                ]
            }
        ]
    }
}
```

### 2. Android App Links Configuration

```json
// public/.well-known/assetlinks.json
[
    {
        "relation": ["delegate_permission/common.handle_all_urls"],
        "target": {
            "namespace": "android_app",
            "package_name": "com.joysnap.app",
            "sha256_cert_fingerprints": [
                "YOUR_APP_SHA256_FINGERPRINT"
            ]
        }
    }
]
```

### 3. React Native Deep Link Handling

```javascript
// App.js hoặc navigation setup
import { useEffect } from 'react';
import { Linking } from 'react-native';

function App() {
    useEffect(() => {
        // Handle deep link khi app được mở từ link
        const handleDeepLink = async (event) => {
            const url = event.url;
            console.log('Deep link received:', url);

            // Parse URL
            // Format: https://appjoysnap.com/gh/{shortCode}
            if (url.includes('/gh/')) {
                const match = url.match(/\/gh\/([a-zA-Z0-9]+)/);
                if (match && match[1]) {
                    const shortCode = match[1];
                    await handleNavigateToEventByShortCode(shortCode);
                }
            }
        };

        // Listen for deep links khi app đang chạy
        Linking.addEventListener('url', handleDeepLink);

        // Check nếu app được mở từ deep link
        Linking.getInitialURL().then((url) => {
            if (url) {
                handleDeepLink({ url });
            }
        });

        return () => {
            Linking.removeAllListeners('url');
        };
    }, []);

    const handleNavigateToEventByShortCode = async (shortCode) => {
        try {
            // Fetch event data
            const response = await fetch(
                `https://api.appjoysnap.com/api/events/by-shortcode/${shortCode}`
            );
            const data = await response.json();

            if (data.success) {
                // Navigate to event detail screen
                navigation.navigate('EventDetail', { event: data.event });
            } else {
                Alert.alert('Lỗi', 'Không tìm thấy event này');
            }
        } catch (error) {
            console.error('Error fetching event:', error);
            Alert.alert('Lỗi', 'Có lỗi xảy ra. Vui lòng thử lại.');
        }
    };

    // Rest of app...
}
```

---

## 📷 Camera Integration với Native

### 1. Camera Permissions

```javascript
// utils/cameraPermissions.js
import { Camera } from 'react-native-vision-camera';
import { Alert, Linking } from 'react-native';

export const requestCameraPermission = async () => {
    try {
        const permission = await Camera.requestCameraPermission();

        if (permission === 'denied') {
            Alert.alert(
                'Cần quyền truy cập camera',
                'joySnap cần quyền truy cập camera để quét mã QR. Vui lòng cấp quyền trong Cài đặt.',
                [
                    { text: 'Huỷ', style: 'cancel' },
                    {
                        text: 'Mở Cài đặt',
                        onPress: () => Linking.openSettings()
                    }
                ]
            );
            return false;
        }

        return permission === 'authorized';
    } catch (error) {
        console.error('Error requesting camera permission:', error);
        return false;
    }
};

export const checkCameraPermission = async () => {
    const permission = await Camera.getCameraPermissionStatus();
    return permission === 'authorized';
};
```

### 2. QR Scanner với Vision Camera (React Native)

```bash
npm install react-native-vision-camera
npm install vision-camera-code-scanner
```

```javascript
// screens/QRScannerScreen.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { Camera, useCameraDevice, useCodeScanner } from 'react-native-vision-camera';
import { X, Flashlight } from 'lucide-react-native';

const QRScannerScreen = ({ navigation, route }) => {
    const [hasPermission, setHasPermission] = useState(false);
    const [torchEnabled, setTorchEnabled] = useState(false);
    const [scanned, setScanned] = useState(false);

    const device = useCameraDevice('back');

    useEffect(() => {
        (async () => {
            const status = await Camera.requestCameraPermission();
            setHasPermission(status === 'authorized');
        })();
    }, []);

    const codeScanner = useCodeScanner({
        codeTypes: ['qr'],
        onCodeScanned: (codes) => {
            if (scanned) return; // Prevent multiple scans

            if (codes.length > 0) {
                const qrData = codes[0].value;
                console.log('QR Scanned:', qrData);

                // Validate joySnap QR code
                if (qrData.includes('appjoysnap.com/gh/')) {
                    setScanned(true);
                    handleQRScanned(qrData);
                } else {
                    Alert.alert(
                        'QR code không hợp lệ',
                        'Vui lòng quét mã QR của joySnap event.'
                    );
                }
            }
        }
    });

    const handleQRScanned = async (url) => {
        // Haptic feedback
        const { trigger } = await import('react-native-haptic-feedback');
        trigger('impactMedium');

        // Extract short code
        const match = url.match(/\/gh\/([a-zA-Z0-9]+)/);
        if (match && match[1]) {
            const shortCode = match[1];

            // Navigate to event
            navigation.replace('EventDetail', { shortCode });
        }
    };

    const toggleTorch = () => {
        setTorchEnabled(!torchEnabled);
    };

    if (!hasPermission) {
        return (
            <View style={styles.container}>
                <Text style={styles.permissionText}>
                    Cần quyền truy cập camera để quét mã QR
                </Text>
            </View>
        );
    }

    if (device == null) {
        return (
            <View style={styles.container}>
                <Text style={styles.permissionText}>
                    Không tìm thấy camera
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Camera
                style={StyleSheet.absoluteFill}
                device={device}
                isActive={true}
                codeScanner={codeScanner}
                torch={torchEnabled ? 'on' : 'off'}
            />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.closeButton}
                >
                    <X size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.title}>Quét Mã QR</Text>
                <TouchableOpacity
                    onPress={toggleTorch}
                    style={[
                        styles.torchButton,
                        torchEnabled && styles.torchButtonActive
                    ]}
                >
                    <Flashlight size={20} color={torchEnabled ? 'black' : 'white'} />
                </TouchableOpacity>
            </View>

            {/* Scanning Frame */}
            <View style={styles.scanFrame}>
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
            </View>

            {/* Instruction */}
            <View style={styles.instructionContainer}>
                <Text style={styles.instructionTitle}>
                    Đưa mã QR vào giữa khung
                </Text>
                <Text style={styles.instructionSubtitle}>
                    Mã QR sẽ được quét tự động
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingHorizontal: 16,
        paddingBottom: 16,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 10,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    torchButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    torchButtonActive: {
        backgroundColor: '#fbbf24',
    },
    scanFrame: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 250,
        height: 250,
        marginLeft: -125,
        marginTop: -125,
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: 'white',
    },
    topLeft: {
        top: 0,
        left: 0,
        borderTopWidth: 4,
        borderLeftWidth: 4,
        borderTopLeftRadius: 16,
    },
    topRight: {
        top: 0,
        right: 0,
        borderTopWidth: 4,
        borderRightWidth: 4,
        borderTopRightRadius: 16,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderBottomWidth: 4,
        borderLeftWidth: 4,
        borderBottomLeftRadius: 16,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderBottomWidth: 4,
        borderRightWidth: 4,
        borderBottomRightRadius: 16,
    },
    instructionContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 40,
        backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center',
    },
    instructionTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    instructionSubtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
    },
    permissionText: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
        padding: 20,
    },
});

export default QRScannerScreen;
```

---

## 🧪 Testing & Security

### 1. Testing QR Code Flow

```javascript
// __tests__/qrcode.test.js
import { generateShortCode, isValidShortCode } from '../utils/shortCodeGenerator';

describe('QR Code System', () => {
    describe('Short Code Generation', () => {
        test('should generate valid short code from UUID', () => {
            const uuid = '123e4567-e89b-12d3-a456-426614174000';
            const shortCode = generateShortCode(uuid);

            expect(shortCode).toBeDefined();
            expect(shortCode.length).toBe(8);
            expect(isValidShortCode(shortCode)).toBe(true);
        });

        test('should generate unique codes for different UUIDs', () => {
            const uuid1 = '123e4567-e89b-12d3-a456-426614174000';
            const uuid2 = '123e4567-e89b-12d3-a456-426614174001';

            const code1 = generateShortCode(uuid1);
            const code2 = generateShortCode(uuid2);

            expect(code1).not.toBe(code2);
        });

        test('should generate consistent code for same UUID', () => {
            const uuid = '123e4567-e89b-12d3-a456-426614174000';

            const code1 = generateShortCode(uuid);
            const code2 = generateShortCode(uuid);

            expect(code1).toBe(code2);
        });
    });

    describe('Short Code Validation', () => {
        test('should validate correct format', () => {
            expect(isValidShortCode('abc123XY')).toBe(true);
            expect(isValidShortCode('ghashajds')).toBe(true);
        });

        test('should reject invalid format', () => {
            expect(isValidShortCode('abc-123')).toBe(false); // Contains dash
            expect(isValidShortCode('abc')).toBe(false); // Too short
            expect(isValidShortCode('abc@123')).toBe(false); // Special char
        });
    });
});
```

### 2. Security Considerations

```javascript
// middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');

// Rate limit cho QR scan endpoint
const qrScanLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 20, // Max 20 requests per minute per IP
    message: 'Too many QR scans from this IP, please try again later',
    standardHeaders: true,
    legacyHeaders: false,
});

// Apply to route
app.get('/api/events/by-shortcode/:shortCode', qrScanLimiter, async (req, res) => {
    // ... handler
});
```

```javascript
// Security validations
const validateEventAccess = async (eventId, userId, shortCode) => {
    // Check if event is public
    // Check if user has access
    // Check if short code matches event
    // Log suspicious activity

    const event = await db.query(
        'SELECT * FROM events WHERE id = $1 AND short_code = $2',
        [eventId, shortCode]
    );

    if (event.rows.length === 0) {
        // Log potential attack
        await db.query(
            `INSERT INTO security_logs (event_type, details, ip_address)
            VALUES ($1, $2, $3)`,
            ['invalid_qr_scan', { eventId, shortCode }, req.ip]
        );
        return false;
    }

    return true;
};
```

---

## 📊 Analytics & Tracking

```javascript
// Track QR scan events
const trackQRScan = async (eventId, userId, metadata) => {
    await analytics.track({
        userId: userId,
        event: 'qr_code_scanned',
        properties: {
            eventId: eventId,
            scanMethod: metadata.scanMethod, // 'native_camera', 'in_app_scanner'
            deviceType: metadata.deviceType,
            timestamp: new Date(),
        }
    });
};
```

---

## 🎉 Tổng Kết

### Flow hoàn chỉnh:

1. **User tạo event** → Backend tạo shortCode → Trả về event data với shortCode
2. **Frontend hiển thị QR** → Generate QR code từ link `https://appjoysnap.com/gh/{shortCode}`
3. **User khác quét QR**:
   - **Camera thường**: Hiện link → Mở browser → Deep link mở app (nếu có)
   - **Trong app joySnap**: Scanner → Parse shortCode → Navigate trực tiếp vào event

### Ưu điểm của hệ thống:

- Short code ngắn gọn, dễ chia sẻ
- QR code nhỏ gọn, dễ quét
- Deep link tự động mở app
- Tracking và analytics chi tiết
- Bảo mật với rate limiting
- Fallback khi collision xảy ra

### Cải tiến trong tương lai:

- Dynamic QR code (có thể thay đổi destination)
- Custom branded QR code với logo
- QR code có thời hạn (expiring links)
- Multi-language support cho landing page
- A/B testing cho QR designs
