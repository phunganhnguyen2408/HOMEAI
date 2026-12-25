import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Check,
    Heart,
    ShoppingCart,
    Sparkles,
    Trash2,
} from "lucide-react";
import { getProductImageUrl } from "../productImages";
import { useCart } from "../context/CartContext";
import "../styles/favorites.css";

function Favorites() {
    const navigate = useNavigate();
    const { addItem } = useCart();
    const [favoriteProducts, setFavoriteProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addedId, setAddedId] = useState(null);

    useEffect(() => {
        let cancelled = false;
        const savedFavorites = JSON.parse(
            localStorage.getItem("homeai_favorites") || "[]"
        );

        Promise.all([
            fetch("http://localhost:5001/api/products"),
            fetch("http://localhost:5001/api/room-products"),
        ])
            .then(async ([oldResponse, roomResponse]) => {
                if (!oldResponse.ok || !roomResponse.ok) {
                    throw new Error("Không thể tải danh sách sản phẩm yêu thích.");
                }

                const [oldData, roomData] = await Promise.all([
                    oldResponse.json(),
                    roomResponse.json(),
                ]);

                const oldProducts = oldData.data || [];
                const roomProducts = (roomData.data || []).map((product) => ({
                    ...product,
                    product_id: `room-${product.id}`,
                }));
                const allProducts = [...oldProducts, ...roomProducts];

                const result = allProducts.filter((product) =>
                    savedFavorites.includes(product.product_id)
                );

                if (!cancelled) {
                    setFavoriteProducts(result);
                }
            })
            .catch((error) => {
                console.log("Lỗi tải sản phẩm yêu thích:", error);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const removeFavorite = (productId) => {
        const savedFavorites = JSON.parse(
            localStorage.getItem("homeai_favorites") || "[]"
        );

        const updatedFavorites = savedFavorites.filter(
            (id) => id !== productId
        );

        localStorage.setItem(
            "homeai_favorites",
            JSON.stringify(updatedFavorites)
        );
        window.dispatchEvent(new Event("storage"));

        setFavoriteProducts((current) =>
            current.filter((product) => product.product_id !== productId)
        );
    };

    const clearAllFavorites = () => {
        localStorage.setItem("homeai_favorites", JSON.stringify([]));
        window.dispatchEvent(new Event("storage"));
        setFavoriteProducts([]);
    };

    const handleAddToCart = (product) => {
        addItem(product, 1, {
            color: product.color || "",
            size: "",
        });
        setAddedId(product.product_id);
        setTimeout(() => {
            setAddedId((current) =>
                current === product.product_id ? null : current
            );
        }, 1400);
    };

    return (
        <main className="favorites-page">
            <div className="favorites-container">
                <div className="favorites-top">
                    <div>
                        <span className="favorites-eyebrow">
                            <Heart size={13} /> HOMEAI WISHLIST
                        </span>
                        <h1>Sản phẩm yêu thích</h1>
                        <p>
                            Những món nội thất bạn đã lưu để dễ dàng so sánh và hoàn
                            thiện không gian sống.
                        </p>
                    </div>

                    <div className="favorites-top-actions">
                        <span className="favorites-count-pill">
                            <Heart size={14} fill="currentColor" />
                            {favoriteProducts.length} sản phẩm
                        </span>

                        {favoriteProducts.length > 0 && (
                            <button
                                type="button"
                                className="favorites-clear-btn"
                                onClick={clearAllFavorites}
                            >
                                <Trash2 size={14} /> Xóa tất cả
                            </button>
                        )}
                    </div>
                </div>

                {loading ? (
                    <p className="favorites-loading">
                        Đang tải danh sách sản phẩm yêu thích...
                    </p>
                ) : favoriteProducts.length === 0 ? (
                    <section className="favorites-empty-card">
                        <div className="favorites-empty-icon">
                            <Heart size={30} />
                        </div>
                        <h2>Chưa có sản phẩm yêu thích nào</h2>
                        <p>
                            Hãy nhấn biểu tượng trái tim trên những mẫu nội thất bạn
                            ưng ý để lưu lại và xem bất cứ lúc nào.
                        </p>
                        <div className="favorites-empty-actions">
                            <Link to="/products" className="fav-btn-primary">
                                Khám phá sản phẩm
                            </Link>
                            <Link to="/ai-design" className="fav-btn-secondary">
                                <Sparkles size={15} /> Tư vấn thiết kế AI
                            </Link>
                        </div>
                    </section>
                ) : (
                    <div className="favorites-grid">
                        {favoriteProducts.map((product) => {
                            const isAdded = addedId === product.product_id;

                            return (
                                <article
                                    className="fav-card"
                                    key={product.product_id}
                                >
                                    <div
                                        className="fav-card-media"
                                        onClick={() =>
                                            navigate(`/products/${product.product_id}`)
                                        }
                                    >
                                        {product.image ? (
                                            <img
                                                src={getProductImageUrl(product.image)}
                                                alt={product.product_name}
                                            />
                                        ) : (
                                            <div className="fav-card-placeholder">
                                                Chưa có hình ảnh
                                            </div>
                                        )}

                                        <button
                                            type="button"
                                            className="fav-heart-remove"
                                            title="Bỏ khỏi yêu thích"
                                            aria-label="Bỏ khỏi yêu thích"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                removeFavorite(product.product_id);
                                            }}
                                        >
                                            <Heart size={18} fill="currentColor" />
                                        </button>
                                    </div>

                                    <div className="fav-card-body">
                                        <h2
                                            className="fav-card-title"
                                            onClick={() =>
                                                navigate(`/products/${product.product_id}`)
                                            }
                                        >
                                            {product.product_name}
                                        </h2>

                                        <p className="fav-card-price">
                                            {Number(product.price || 0).toLocaleString("vi-VN")} ₫
                                        </p>

                                        <div className="fav-card-specs">
                                            {product.material && (
                                                <span>Chất liệu: {product.material}</span>
                                            )}
                                            {product.color && (
                                                <span>Màu: {product.color}</span>
                                            )}
                                        </div>

                                        <div className="fav-card-actions">
                                            <button
                                                type="button"
                                                className={`fav-add-cart-btn ${isAdded ? "added" : ""}`}
                                                onClick={() => handleAddToCart(product)}
                                            >
                                                {isAdded ? (
                                                    <>
                                                        <Check size={15} /> Đã thêm
                                                    </>
                                                ) : (
                                                    <>
                                                        <ShoppingCart size={15} /> Thêm vào giỏ
                                                    </>
                                                )}
                                            </button>

                                            <button
                                                type="button"
                                                className="fav-detail-btn"
                                                onClick={() =>
                                                    navigate(`/products/${product.product_id}`)
                                                }
                                            >
                                                Chi tiết
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </main>
    );
}

export default Favorites;
