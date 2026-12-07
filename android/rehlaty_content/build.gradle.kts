plugins {
    id("com.android.asset-pack")
}

assetPack {
    packName.set("rehlaty_content")
    dynamicDelivery {
        deliveryType.set("install-time")
    }
}
