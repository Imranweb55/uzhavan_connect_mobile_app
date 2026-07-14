import { useEffect } from 'react';
import SmsRetriever from 'react-native-sms-retriever';

export default function useAutoOtp(setValue, otpLength = 6) {

    useEffect(() => {
        let smsListener = null;

        const startOtpListener = async () => {
            try {
                await SmsRetriever.startSmsRetriever();
                console.log("📩 Waiting for OTP SMS...");

                smsListener = SmsRetriever.addSmsListener(event => {
                    console.log("📩 SMS Received:", event.message);

                    const regex = new RegExp(`\\b\\d{${otpLength}}\\b`);
                    const code = event.message.match(regex)?.[0];

                    if (code) {
                        console.log("✔ OTP Auto Fill:", code);
                        setValue(code);

                        if (smsListener && SmsRetriever.removeSmsListener) {
                            SmsRetriever.removeSmsListener();
                            smsListener = null;
                        }
                    }
                });

            } catch (error) {
                console.log("❌ OTP listener error:", error);
            }
        };

        startOtpListener();

        return () => {
            console.log("🧹 Listener cleaned");
            if (smsListener && SmsRetriever.removeSmsListener) {
                SmsRetriever.removeSmsListener();
                smsListener = null;
            }
        };
    }, [setValue, otpLength]);
}
