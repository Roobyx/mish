import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error: "सर्वर में एक अनपेक्षित त्रुटि हुई। पूरी जानकारी के लिए सर्वर लॉग देखें।",
    not_found: "कोई रूट या संसाधन इस अनुरोध से मेल नहीं खाता।",
    unauthorized:
      "बेयरर टोकन आवश्यक है। MISH_AUTH_TOKEN या <dataDir>/auth-token का उपयोग करके Authorization: Bearer <token> भेजें।",
    forbidden_host: "Host हेडर अनुमत सूची में नहीं है।",
    cross_site_request: "अनुरोध किसी दूसरी साइट से आया है। mish UI को उसी ऑरिजिन पर खोलें।",
    invalid_origin: "Origin हेडर एक मान्य URL नहीं है।",
    cross_origin_request: "Origin अनुरोध के Host से मेल नहीं खाता।",
    unsupported_media_type: "असुरक्षित अनुरोधों में Content-Type: application/json का उपयोग होना चाहिए।",
    rate_limited: "पिछले एक मिनट में बहुत अधिक अनुरोध। थोड़ा रुककर फिर से प्रयास करें।",
    payload_too_large: "अनुरोध का बॉडी MISH_MAX_BODY_BYTES (डिफ़ॉल्ट 1 MiB) से बड़ा है।",
    docker_disabled: "Docker इंटीग्रेशन बंद है। इन रूट को सक्षम करने के लिए MISH_DOCKER=true सेट करें।",
    invalid_json: "अनुरोध का बॉडी मान्य JSON नहीं है।",
    invalid_roots: "roots में 1 से 32 तक गैर-रिक्त स्ट्रिंग होनी चाहिए।",
    invalid_cron: "cron एक 5-फ़ील्ड क्रॉन एक्सप्रेशन होना चाहिए (उदाहरण: 0 3 * * *)।",
    invalid_enabled: "enabled एक बूलियन होना चाहिए।",
    invalid_export_format: "format का मान csv या json होना चाहिए।",
    invalid_keep: "keep एक संख्या होनी चाहिए।",
    invalid_docker_overlay_request: "scan और container, दोनों क्वेरी पैरामीटर आवश्यक हैं।",
    scheduler_unavailable: "इस सर्वर पर शेड्यूलर उपलब्ध नहीं है।",
    too_many_streams: "एक साथ बहुत अधिक प्रोग्रेस स्ट्रीम हैं। स्कैन का कोई दूसरा टैब बंद करें और फिर से प्रयास करें।",
    parse_error: "कोर ने ऐसा रिस्पॉन्स लौटाया जिसे सर्वर पार्स नहीं कर सका।",
    invalid_request: "सर्वर ने कोर को एक अमान्य JSON-RPC अनुरोध भेजा।",
    method_not_found: "कोर इस मेथड को लागू नहीं करता। हो सकता है सर्वर और कोर के संस्करण मेल न खाते हों।",
    invalid_params: "कोर ने अनुरोध के पैरामीटर अस्वीकार कर दिए।",
    conflict: "किसी विरोधी ऑपरेशन के कारण कोर ने अनुरोध अस्वीकार कर दिया।",
    unsupported_format: "स्नैपशॉट ऐसे इंडेक्स फ़ॉर्मेट का उपयोग करता है जिसे यह बिल्ड सपोर्ट नहीं करता।",
    core_unavailable:
      "mish कोर तक पहुँचा नहीं जा सकता। MISH_CORE_BIN और MISH_CORE_SOCKET जाँचें, फिर कंटेनर लॉग पढ़ें।",
  },
};

export default errors;
