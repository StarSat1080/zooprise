const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { logger } = require("firebase-functions");
const axios = require("axios");

// Твои проверенные данные
const TOKEN = "8442466149:AAGI3PrkmQJGbr1xdu6MbD7moeUY6blKI7A";
const CHAT_ID = "6212845501";

exports.sendZooPriseNotification = onDocumentCreated("users/{userId}", async (event) => {
    const snapshot = event.data;
    if (!snapshot) return null;

    const data = snapshot.data();
    logger.log("🚀 Триггер сработал! Данные в базе:", data);

    // Собираем текст, проверяя все возможные поля
    const userIdentifier = data.email || data.name || "Без имени/почты";
    const userPhone = data.phone || "не оставил номер";
    const userRole = data.role || "не указана";

    // Убираем отступы перед строками, чтобы в Telegram текст был ровным
    const message = `☀️ **ZooPrise: Регистрация!**

👤 **Пользователь:** ${userIdentifier}
🎭 **Роль:** ${userRole}
📞 **Телефон:** ${userPhone}
🆔 **ID:** ${event.params.userId}

--------------------------
Бот Котолавки на связи! 🐾`;

    try {
        await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
            chat_id: CHAT_ID,
            parse_mode: 'Markdown',
            text: message
        });
        logger.log("✅ Успешно отправлено в Telegram");
    } catch (error) {
        logger.error("❌ Ошибка отправки:", error.message);
        if (error.response) {
            logger.error("Детали от Telegram:", error.response.data);
        }
    }
    return null;
});
