import SSLCommerzPayment from "sslcommerz-lts";

const sslCommerzConfig = {
  store_id: process.env.SSL_STORE_ID,
  store_passwd: process.env.SSL_STORE_PASS,
  is_live: false, //true for live, false for sandbox
};

const sslInit = async (data) => {
  const sslcz = new SSLCommerzPayment(
    sslCommerzConfig.store_id,
    sslCommerzConfig.store_passwd,
    sslCommerzConfig.is_live
  );

  console.log("SSL init start", {
    hasStoreId: !!sslCommerzConfig.store_id,
    hasPass: !!sslCommerzConfig.store_passwd,
    isLive: sslCommerzConfig.is_live,
    successUrl: data.success_url,
  });

  try {
    const response = await sslcz.init(data);
    console.log("SSL init response:", JSON.stringify(response));
    if (!response || !response.status === SUCCESS || !response.GatewayPageURL) {
      throw new Error(
        `SSLCommerz init failed: ${response?.failedreason || response?.message || "unknown error"}`
      );
    }
    return response;
  } catch (error) {
    console.error("SSL init error:", {
      name: error.name,
      message: error.message,
      code: error.code,
      cause: error.cause?.message,
    });
    throw error;
  }
};

export { sslCommerzConfig, sslInit };
