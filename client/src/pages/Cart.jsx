import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CheckCircle2,
    Heart,
    MapPin,
    PackageCheck,
    Phone,
    ShieldCheck,
    ShoppingBag,
    Trash2,
    Truck,
    UserRound,
} from "lucide-react";
import { API_URL } from "../config/api";
import { useCart } from "../context/CartContext";
import "../styles/cart.css";

const money = (value) => `${Number(value).toLocaleString("vi-VN")} ₫`;

function getSavedName() {
    try {
        return JSON.parse(localStorage.getItem("homeai_user") || "null")?.full_name || "";
    } catch {
        return "";
    }
}

function Cart() {
    const navigate = useNavigate();
    const { items, itemCount, updateQuantity, removeItem } = useCart();
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [receiverName, setReceiverName] = useState(getSavedName);
    const [receiverPhone, setReceiverPhone] = useState("");
    const [address, setAddress] = useState("");
    const [note, setNote] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const total = items.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    const beginCheckout = () => {
        if (!localStorage.getItem("homeai_token")) {
            navigate("/login", {
                state: {
                    from: "/cart",
                    message: "Đăng nhập để hoàn tất đơn hàng."
                }
            });
            return;
        }

        setError("");
        setCheckoutOpen(true);
    };

    const submitOrder = async (event) => {
        event.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        setError("");

        try {
            const token = localStorage.getItem("homeai_token");
            if (!token) {
                navigate("/login", {
                    state: {
                        from: "/cart",
                        message: "Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại."
                    }
                });
                return;
            }

            const response = await fetch(`${API_URL}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    receiver_name: receiverName,
                    receiver_phone: receiverPhone,
                    address,
                    note,
                    items: items.map((item) => ({
                        product_id: item.productId,
                        quantity: item.quantity
                    }))
                })
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Không thể tạo đơn hàng.");
            }

            items.forEach((item) => removeItem(item.key));
            navigate("/account", {
                replace: true,
                state: {
                    notice: `Đặt hàng thành công! Mã đơn ${result.data.order_code}. Bạn thanh toán khi nhận hàng.`
                }
            });
        } catch (orderError) {
            console.error("Lỗi đặt hàng:", orderError);
            setError(orderError.message || "Không thể kết nối máy chủ.");
        } finally {
            setSubmitting(false);
        }
    };

    if (!items.length) {
        return (
            <main className="cart-shell">
                <section className="cart-empty-card">
                    <div className="cart-empty-icon">
                        <ShoppingBag size={30} />
                    </div>
                    <h1>Giỏ hàng của bạn đang trống</h1>
                    <p>
                        Hãy chọn những món nội thất phù hợp để bắt đầu hoàn thiện
                        ngôi nhà mơ ước cùng HOMEAI.
                    </p>
                    <div className="cart-empty-actions">
                        <Link to="/products" className="cart-primary">
                            Khám phá sản phẩm
                        </Link>
                        <Link to="/favorites" className="cart-secondary">
                            <Heart size={15} /> Xem sản phẩm yêu thích
                        </Link>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="cart-shell">
            <div className="cart-page">
                <div className="cart-topbar">
                    <Link className="cart-back-link" to="/products">
                        <ArrowLeft size={15} /> Tiếp tục mua sắm
                    </Link>

                    <div className="cart-steps" aria-label="Tiến trình đặt hàng">
                        <span className={!checkoutOpen ? "active" : "done"}>
                            <b>1</b> Giỏ hàng
                        </span>
                        <i />
                        <span className={checkoutOpen ? "active" : ""}>
                            <b>2</b> Thông tin giao hàng
                        </span>
                        <i />
                        <span>
                            <b>3</b> Hoàn tất
                        </span>
                    </div>
                </div>

                <div className="cart-heading">
                    <div>
                        <span className="cart-eyebrow">HOMEAI SMART INTERIOR</span>
                        <h1>Giỏ hàng của bạn</h1>
                    </div>
                    <span className="cart-item-count">
                        <ShoppingBag size={14} /> {itemCount} sản phẩm
                    </span>
                </div>

                <div className="cart-layout">
                    <section className="cart-items" aria-label="Sản phẩm trong giỏ hàng">
                        {items.map((item) => {
                            const lineTotal = Number(item.price) * item.quantity;

                            return (
                                <article className="cart-item" key={item.key}>
                                    <Link
                                        to={`/products/${item.productId}`}
                                        className="cart-item-image"
                                    >
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} />
                                        ) : (
                                            <PackageCheck size={28} />
                                        )}
                                    </Link>

                                    <div className="cart-item-info">
                                        <h2>
                                            <Link to={`/products/${item.productId}`}>
                                                {item.name}
                                            </Link>
                                        </h2>

                                        {(item.color || item.size) && (
                                            <div className="cart-item-variants">
                                                {item.color && <span>Màu: {item.color}</span>}
                                                {item.size && <span>Kích thước: {item.size}</span>}
                                            </div>
                                        )}

                                        <p className="cart-unit-price">
                                            Đơn giá: <strong>{money(item.price)}</strong>
                                        </p>
                                    </div>

                                    <div className="cart-item-controls">
                                        <div className="cart-quantity" aria-label="Số lượng">
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                                aria-label="Giảm số lượng"
                                            >
                                                −
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                type="button"
                                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                                aria-label="Tăng số lượng"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div className="cart-line-total">
                                            {money(lineTotal)}
                                        </div>

                                        <button
                                            className="cart-remove"
                                            type="button"
                                            onClick={() => removeItem(item.key)}
                                            aria-label={`Xóa ${item.name}`}
                                        >
                                            <Trash2 size={14} /> Xóa
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </section>

                    <aside className="cart-summary">
                        <div className="cart-summary-head">
                            <span className="cart-eyebrow">ĐƠN HÀNG CỦA BẠN</span>
                            <h2>Tóm tắt đơn hàng</h2>
                        </div>

                        <div className="cart-summary-rows">
                            <p>
                                <span>Tổng số lượng</span>
                                <strong>{itemCount} sản phẩm</strong>
                            </p>
                            <p>
                                <span>Tạm tính</span>
                                <strong>{money(total)}</strong>
                            </p>
                            <p>
                                <span>Phí vận chuyển</span>
                                <strong className="cart-free">Miễn phí</strong>
                            </p>
                        </div>

                        <div className="cart-total">
                            <span>Tổng thanh toán</span>
                            <strong>{money(total)}</strong>
                        </div>

                        <div className="cart-cod-note">
                            <CheckCircle2 size={16} />
                            <span>Thanh toán khi nhận hàng (COD)</span>
                        </div>

                        {!checkoutOpen ? (
                            <button
                                type="button"
                                className="cart-primary"
                                onClick={beginCheckout}
                            >
                                Tiến hành đặt hàng
                            </button>
                        ) : (
                            <form className="cart-checkout-form" onSubmit={submitOrder}>
                                <h3>Thông tin nhận hàng</h3>
                                <label>
                                    <span>Họ tên người nhận</span>
                                    <div className="cart-form-field">
                                        <UserRound size={16} />
                                        <input
                                            autoComplete="name"
                                            required
                                            maxLength={150}
                                            value={receiverName}
                                            onChange={(event) => setReceiverName(event.target.value)}
                                        />
                                    </div>
                                </label>
                                <label>
                                    <span>Số điện thoại</span>
                                    <div className="cart-form-field">
                                        <Phone size={16} />
                                        <input
                                            type="tel"
                                            autoComplete="tel"
                                            required
                                            value={receiverPhone}
                                            onChange={(event) => setReceiverPhone(event.target.value)}
                                            placeholder="09xxxxxxxx"
                                        />
                                    </div>
                                </label>
                                <label>
                                    <span>Địa chỉ giao hàng</span>
                                    <div className="cart-form-field cart-address-field">
                                        <MapPin size={16} />
                                        <textarea
                                            autoComplete="street-address"
                                            required
                                            maxLength={2000}
                                            rows={3}
                                            value={address}
                                            onChange={(event) => setAddress(event.target.value)}
                                            placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                                        />
                                    </div>
                                </label>
                                <label>
                                    <span>Ghi chú <small>(không bắt buộc)</small></span>
                                    <textarea
                                        maxLength={1000}
                                        rows={2}
                                        value={note}
                                        onChange={(event) => setNote(event.target.value)}
                                        placeholder="Lưu ý khi giao hàng"
                                    />
                                </label>
                                {error && <p className="cart-error" role="alert">{error}</p>}
                                <button
                                    type="submit"
                                    className="cart-primary"
                                    disabled={submitting}
                                >
                                    {submitting ? "Đang tạo đơn..." : `Xác nhận đặt hàng · ${money(total)}`}
                                </button>
                                <button
                                    className="cart-cancel-checkout"
                                    type="button"
                                    onClick={() => {
                                        setCheckoutOpen(false);
                                        setError("");
                                    }}
                                >
                                    Quay lại giỏ hàng
                                </button>
                            </form>
                        )}

                        <div className="cart-perks">
                            <span><Truck size={14} /> Miễn phí vận chuyển &amp; lắp đặt</span>
                            <span><ShieldCheck size={14} /> Bảo hành chính hãng 24 tháng</span>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default Cart;
