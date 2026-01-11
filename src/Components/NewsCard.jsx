import React from 'react';
import { FaStar, FaEye, FaBookmark, FaShareAlt } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
    const { 
        id,
        title, 
        author, 
        thumbnail_url, 
        details, 
        rating, 
        total_view, 
        tags 
    } = news;

    // Format the date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    // Create star rating display
    const renderStars = () => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <FaStar 
                    key={i} 
                    className={i < rating.number ? "text-orange-400" : "text-gray-300"} 
                />
            );
        }
        return stars;
    };

    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
            {/* Author Section */}
            <div className="flex items-center justify-between p-4 pb-0">
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="w-12 rounded-full">
                            <img src={author.img} alt={author.name} />
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-sm">{author.name}</p>
                        <p className="text-xs text-gray-500">
                            {formatDate(author. published_date)}
                        </p>
                    </div>
                </div>
                
                {/* Bookmark and Share Icons */}
                <div className="flex gap-2">
                    <button className="btn btn-ghost btn-sm btn-circle">
                        <FaBookmark className="text-gray-500" />
                    </button>
                    <button className="btn btn-ghost btn-sm btn-circle">
                        <FaShareAlt className="text-gray-500" />
                    </button>
                </div>
            </div>

            {/* Title */}
            <div className="px-4 pt-3">
                <h2 className="card-title text-lg font-bold leading-tight">
                    {title}
                </h2>
            </div>

            {/* Image */}
            <figure className="px-4 pt-4">
                <img 
                    src={thumbnail_url} 
                    alt={title}
                    className="rounded-xl w-full h-64 object-cover"
                />
            </figure>

            <div className="card-body pt-4">
                {/* Article Details */}
                <p className="text-gray-600 text-sm leading-relaxed">
                    {details. substring(0, 200)}...
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 my-3">
                    {tags.map((tag, index) => (
                        <span 
                            key={index}
                            className="text-xs text-blue-600 hover:underline cursor-pointer"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Read More Link */}
                <Link 
                    to={`/news/${id}`} 
                    className="text-orange-500 font-semibold text-sm hover:underline"
                >
                    Read More
                </Link>

                {/* Rating and Views */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    {/* Star Rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                            {renderStars()}
                        </div>
                        <span className="text-sm font-semibold">{rating.number}</span>
                    </div>

                    {/* View Count */}
                    <div className="flex items-center gap-2 text-gray-600">
                        <FaEye />
                        <span className="text-sm font-semibold">{total_view}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;