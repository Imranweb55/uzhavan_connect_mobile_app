import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import { Linking, Platform } from 'react-native';
import { showToast } from '../../../../Utils/Helper/toastHelper';

export const downloadAndOpenFile = async ({ fileUrl, fileName }) => {
    try {
        if (!fileUrl) {
            showToast('error', 'No file URL provided');
            return;
        }
        const browserDownloadUrl = `${fileUrl}?download=1`;
        const downloadPath = Platform.OS === 'android' ? `${RNFS.DownloadDirectoryPath}/${fileName}` : `${RNFS.DocumentDirectoryPath}/${fileName}`;
        const result = await RNFS.downloadFile({ fromUrl: fileUrl, toFile: downloadPath }).promise;

        if (result?.statusCode === 200) {

            showToast('success', Platform.OS === 'android' ? 'File saved in Downloads folder' : 'File downloaded successfully');

            FileViewer.open(downloadPath, { showOpenWithDialog: true, type: 'application/pdf' }).then(() => console.log("File opened")).catch(async (err) => {
                console.log("File open error:", err);
                showToast('error', 'No PDF app found. Opening in browser...');
                await Linking.openURL(browserDownloadUrl);
            });
        } else {
            showToast('error', 'Download failed');
        }

    } catch (error) {
        console.error("Download error:", error);
        showToast('error', 'Something went wrong while downloading');
    }
};