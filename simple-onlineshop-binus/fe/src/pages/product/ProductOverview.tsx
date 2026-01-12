import { useNavigate } from "react-router";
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

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function ProductOverview() {
    const [products, setProducts] = useState<Product[] | null>(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get("product");
                setProducts(response.data.data);
            } catch (err) {
                console.error("Error fetching products:", err);
            }
        }
        fetchData();
    }, []);

    const ProductCard: React.FC<ProductProps> = ({ data }) => {
        const [isMore, setMore] = useState(false);
        const idrFormatter = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
        });
        async function deleteData(id: string) {
            const response = await api.delete(`product/${id}`);
            if (response) window.location.reload();
        }
        async function editData(id: string) {
            const response = await api.put(`product/${id}`);
            if (response) window.location.reload();
        }
        async function addData(id: string) {
            const response = await api.post(`product`);
            if (response) window.location.reload();
        }
        const navigate = useNavigate();
        return (
            <div className="max-w-sm bg-white rounded-lg shadow-md hover:shadow-lg overflow-hidden">
                <div>
                    <img src={data?.image} alt="" />
                </div>
                {/* Product Info */}
                <div className="p-4">
                    <div className="flex justify-between">
                        <div className="flex items-center mb-2">
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded mr-2">
                                {data?.condition}
                            </span>
                            <p className="text-sm text-gray-700">{data?.title}</p>
                        </div>
                        {/* <div className="bg-gray-200 static p-1 rounded-full hover:cursor-pointer" onClick={() => setMore(true)}>
                            <Icon icon={'proicons:more-vertical'} className="text-gray-400" fontSize={'24px'}></Icon>
                            <div className="absolute z-100 top-0 left-0 w-50 h-50 bg-gray-500">
                                <a href=""></a>
                                <a href=""></a>
                                <a href=""></a>
                            </div>
                        </div> */}
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline mb-2">
                        <span className="text-2xl font-bold text-red-600">{idrFormatter.format(data?.price || 0)}</span>
                    </div>

                    <div className="flex gap-4">
                        {/* <button className="flex items-center justify-between mt-4 bg-yellow-500 text-white rounded-lg p-2 w-full text-center">Edit</button>
                        <button className="flex items-center justify-between mt-4 bg-red-600 text-white rounded-lg p-2 w-full text-center">Delete</button> */}
                        <button className="flex items-center justify-between mt-4 bg-blue-600 text-white rounded-lg p-2 w-full text-center" onClick={() => { navigate(`/product/${data?._id}`) }}>Detail</button>
                        <button className="flex items-center justify-between mt-4 bg-yellow-500 text-white rounded-lg p-2 w-full text-center" onClick={() => { editData(data?._id || '') }}>Edit</button>
                        <button className="flex items-center justify-between mt-4 bg-red-600 text-white rounded-lg p-2 w-full text-center" onClick={() => { deleteData(data?._id || '') }}>Delete</button>
                    </div>
                </div>
            </div>
        );
    }

    const Dialog: React.FC<DialogProps> = ({ isOpen, onClose, title, children }) => {
        if (!isOpen) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/50 transition-opacity"
                // onClick={onClose}
                />

                {/* Dialog */}
                <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 transform transition-all">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                        <button
                            onClick={onClose}
                            className="text-[#374957] hover:text-gray-600 transition-colors"
                        >
                            <i className="fi-rr-cross-small"></i>
                        </button>
                    </div>

                    {/* Content */}
                    <div className="px-6 pb-6">
                        {children}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col mt-10 h-screen">
            <div className="flex justify-between">
                <div>
                    <h1>Product Overview</h1>
                    <p>Here is a list of our products.</p>
                </div>
                <div>
                    <button className="flex items-center justify-between mt-4 bg-blue-600 text-white rounded-lg p-2">Add new data</button>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
                {
                    products ? products.map(product => (
                        <div key={product._id}>
                            <ProductCard data={product} />
                        </div>
                    )) : <p>Loading products...</p>
                }
            </div>
        </div>
    );
}


export default ProductOverview