import { useNavigate, useParams } from "react-router";
import api from "../../lib/axios";
import React, { useEffect, useState } from "react";

interface Product {
    _id: string,
    title: string,
    description: string,
    image: string,
    condition: string,
    quantity: number,
    price: number,
    seller: string,
}

interface ProductProps {
    data?: Product,
}


function ProductOverview() {
    const [products, setProducts] = useState<Product | null>(null);
    const params = useParams();
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get(`product/${params.id}`);
                setProducts(response.data.data);
            } catch (err) {
                console.error("Error fetching products:", err);
            }
        }
        fetchData();
    }, []);

    return (
        <div className="flex flex-col mt-10 h-screen">
            <div className="grid grid-cols-3 gap-4">
                {
                    products?.title
                }
            </div>
        </div>
    );
}

export const ProductCard: React.FC<ProductProps> = ({ data }) => {
    const idrFormatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    });
    const navigate = useNavigate();
    return (
        <div className="max-w-sm bg-white rounded-lg shadow-md hover:shadow-lg hover:cursor-pointer overflow-hidden" onClick={() => navigate(`/product/${data?._id}`)}>
            <div>
                <img src={data?.image} alt="" />
            </div>
            {/* Product Info */}
            <div className="p-4">
                <div className="flex items-center mb-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded mr-2">
                        {data?.condition}
                    </span>
                    <p className="text-sm text-gray-700">{data?.title}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline mb-2">
                    <span className="text-2xl font-bold text-red-600">{ idrFormatter.format(data?.price || 0) }</span>
                </div>
            </div>
        </div>
    );
}

export default ProductOverview