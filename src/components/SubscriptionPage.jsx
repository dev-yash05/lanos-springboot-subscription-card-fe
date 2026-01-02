import axios from "axios";
import React, { useEffect, useState } from "react";

const SubscriptionPage = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/v1/subscriptions"
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  if (!data) return <div className="h-screen  w-screen flex items-center justify-center">Loading...</div>;

  return (
    <div>
      <div className="h-screen flex flex-wrap items-center justify-center gap-6 p-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition hover:shadow-xl min-h-120"
          >
            {/* Tags */}
            <div className="mb-3 flex flex-wrap gap-2">
              {item.tags?.map((tag, i) => (
                <span
                  key={i}
                  className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-gray-900">
              {item.subscriptionName}
            </h2>

            {/* Description */}
            <p className="mt-2 text-sm text-gray-600">{item.description}</p>

            {/* Pricing */}
            <div className="mt-4 flex items-end gap-2">
              <span className="text-3xl font-extrabold text-gray-900">
                ₹{item.sellingPrice}
              </span>
              {item.costPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{item.costPrice}
                </span>
              )}
              {item.discount && (
                <span className="ml-auto text-sm font-semibold text-green-600">
                  {item.discount}% OFF
                </span>
              )}
            </div>

            {/* Hint */}
            {item.hint && (
              <p className="mt-2 text-sm text-green-600">{item.hint}</p>
            )}

            {/* Features */}
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              {item.features?.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              {item.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionPage;
