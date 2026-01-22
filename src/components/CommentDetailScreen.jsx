import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import CommentDetailView from './CommentDetailView';

/**
 * CommentDetailScreen - Standalone screen for viewing comment detail
 *
 * Route: /comment/:commentId
 *
 * Features:
 * - Loads comment by ID from MOCK_COMMENTS
 * - Displays CommentDetailView full screen
 * - Navigate between comments with swipe
 * - Back button returns to notification or previous screen
 */

// Import MOCK_COMMENTS from EventComments (we'll need to export it)
const MOCK_COMMENTS = [
    {
        id: 1,
        type: 'image_text',
        content: 'Rất đẹp, tôi rất thích! very good. Tôi sẽ tham gia.',
        mediaUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Misapprehend...', avatar: 'https://i.pravatar.cc/150?img=1' }
    },
    {
        id: 2,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop',
        user: { name: 'John Doe', avatar: 'https://i.pravatar.cc/150?img=2' }
    },
    {
        id: 3,
        type: 'text',
        content: 'Chương trình quá tuyệt vời! Mọi người nên đi sớm để check-in nhé, đông lắm đó. Hẹn gặp mọi người ở cổng chính nhé! ❤️',
        user: { name: 'Alice Nguyen', avatar: 'https://i.pravatar.cc/150?img=3' }
    },
    {
        id: 4,
        type: 'video_text',
        content: 'Không khí sôi động quá nè các bác ơi! 🎵',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cheering-crowd-at-a-concert-4573-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Music Lover', avatar: 'https://i.pravatar.cc/150?img=4' }
    },
    {
        id: 5,
        type: 'image_text',
        content: 'Team mình đã sẵn sàng! 🏃‍♂️',
        mediaUrl: 'https://images.unsplash.com/photo-1480099225005-2513f8946dc6?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Runner Group', avatar: 'https://i.pravatar.cc/150?img=5' }
    },
    {
        id: 6,
        type: 'text',
        content: 'Vé mua ở đâu vậy mọi người? Có ai pass lại không?',
        user: { name: 'Hỏi Dạo', avatar: 'https://i.pravatar.cc/150?img=6' }
    },
    {
        id: 7,
        type: 'image_text',
        content: 'Check-in cùng thần tượng! 😍',
        mediaUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Fan Girl', avatar: 'https://i.pravatar.cc/150?img=7' }
    },
    {
        id: 8,
        type: 'image',
        content: null,
        mediaUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e8d03?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Photographer', avatar: 'https://i.pravatar.cc/150?img=8' }
    },
    {
        id: 9,
        type: 'text',
        content: 'Tuyệt vời!!!',
        user: { name: 'Shorty', avatar: 'https://i.pravatar.cc/150?img=9' }
    },
    {
        id: 10,
        type: 'video',
        content: null,
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-people-dancing-at-a-party-4231-large.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Party Boy', avatar: 'https://i.pravatar.cc/150?img=10' }
    },
    {
        id: 11,
        type: 'image_text',
        content: 'Hoàng hôn hôm nay đẹp quá.',
        mediaUrl: 'https://images.unsplash.com/photo-1616036740257-9449ea1f6605?q=80&w=600&auto=format&fit=crop',
        user: { name: 'Sunset Hunter', avatar: 'https://i.pravatar.cc/150?img=11' }
    },
    {
        id: 12,
        type: 'gif_text',
        content: 'Hóng quá đi mất!!',
        mediaUrl: 'https://media.giphy.com/media/oF5oUYTOhvFnO/giphy.gif',
        user: { name: 'Gif Master', avatar: 'https://i.pravatar.cc/150?img=12' }
    }
];

const CommentDetailScreen = () => {
    const { commentId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [currentComment, setCurrentComment] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Parse commentId to number
        const id = parseInt(commentId, 10);

        console.log('CommentDetailScreen - commentId from URL:', id);

        // Find comment by ID
        const comment = MOCK_COMMENTS.find(c => c.id === id);
        const index = MOCK_COMMENTS.findIndex(c => c.id === id);

        console.log('CommentDetailScreen - Found comment:', comment);
        console.log('CommentDetailScreen - Index:', index);

        if (comment) {
            setCurrentComment(comment);
            setCurrentIndex(index);
        } else {
            console.error('CommentDetailScreen - Comment not found with ID:', id);
            // Redirect back if comment not found
            navigate(-1);
        }
    }, [commentId, navigate]);

    /**
     * Handle close - go back to notifications screen
     */
    const handleClose = () => {
        console.log('CommentDetailScreen - handleClose called');
        console.log('CommentDetailScreen - Current location:', window.location.pathname);
        console.log('CommentDetailScreen - Navigating to /notifications');

        // Navigate back to notifications
        // Use replace: false to add to history
        navigate('/notifications', { replace: false });
    };

    /**
     * Handle navigate to another comment
     */
    const handleNavigate = (newIndex) => {
        if (newIndex >= 0 && newIndex < MOCK_COMMENTS.length) {
            const newComment = MOCK_COMMENTS[newIndex];
            setCurrentComment(newComment);
            setCurrentIndex(newIndex);

            // Update URL without adding to history
            navigate(`/comment/${newComment.id}`, { replace: true });
        }
    };

    // Don't render until we have the comment
    if (!currentComment) {
        return null;
    }

    return (
        <CommentDetailView
            item={currentComment}
            allComments={MOCK_COMMENTS}
            currentIndex={currentIndex}
            onClose={handleClose}
            onNavigate={handleNavigate}
        />
    );
};

export default CommentDetailScreen;
