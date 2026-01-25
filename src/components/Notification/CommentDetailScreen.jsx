import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import CommentDetailView from './CommentDetailView';
import { MOCK_COMMENTS } from '../../data/mockComments';

/**
 * CommentDetailScreen - Standalone screen for viewing comment detail
 *
 * Route: /comment/:commentId
 *
 * Features:
 * - Loads comment by ID from centralized MOCK_COMMENTS
 * - Displays CommentDetailView full screen
 * - Navigate between comments with swipe
 * - Back button returns to notification or previous screen
 * 
 * DATA SOURCE: src/data/mockComments.js (centralized)
 */

const CommentDetailScreen = () => {
    const { commentId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [currentComment, setCurrentComment] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Parse commentId to number
        const id = parseInt(commentId, 10);

        // console.log('CommentDetailScreen - commentId from URL:', id);

        // Find comment by ID
        const comment = MOCK_COMMENTS.find(c => c.id === id);
        const index = MOCK_COMMENTS.findIndex(c => c.id === id);

        // console.log('CommentDetailScreen - Found comment:', comment);
        // console.log('CommentDetailScreen - Index:', index);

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
     * Handle close - go back to previous screen
     * 
     * IMPORTANT: Use navigate(-1) instead of navigate('/notifications')
     * to avoid creating duplicate history entries.
     * 
     * This ensures proper back button behavior:
     * Home → Notifications → Comment → Back → Notifications → Back → Home ✅
     */
    const handleClose = () => {
        // console.log('CommentDetailScreen - handleClose called');
        // console.log('CommentDetailScreen - Current location:', window.location.pathname);
        // console.log('CommentDetailScreen - Navigating back with navigate(-1)');

        // Use browser back to return to previous screen
        // This maintains proper history stack
        navigate(-1);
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
