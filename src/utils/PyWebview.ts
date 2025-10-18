import {PyWebviewApis} from "@/apis";
import {ElMessage} from "element-plus";

interface PyWebview {
    apis: PyWebviewApis
}

let pyWebview: PyWebview | null = null

const getAndWaitForPyWebviewInit = (frequency: number = 100, timeout: number = 60000): Promise<{
    apis: PyWebviewApis
}> => {
    return new Promise((resolve, reject) => {
        let checkInterval: number | null = null
        let timeoutId: number | null = null
        checkInterval = window.setInterval(() => {
            if (window.pywebview?.api) {
                clearInterval(checkInterval!)
                if (timeoutId) clearTimeout(timeoutId)
                resolve(window.pywebview)
            }
        }, frequency)

        timeoutId = window.setTimeout(() => {
            if (checkInterval) {
                clearInterval(checkInterval)
                ElMessage.error('未找到PyWebview，请确保应用运行在 PyWebView 环境中。')
                reject(new Error('Failed to load events!'))
            }
        }, timeout)
    })
};

const getPyWebview = async (): Promise<PyWebview> => {
    if (!pyWebview) {
        pyWebview = await getAndWaitForPyWebviewInit()
    }
    return pyWebview
}

let apis: PyWebviewApis | null = null;

export const getApis = (): PyWebviewApis => {
    if (!apis) {
        throw new Error("api对象不存在，请检查运行环境！");
    }
    return apis
}

export const initApis = async () => {
    if (!apis) {
        apis = {} as PyWebviewApis;
        const tempApis = (await getPyWebview()).api;
        for (const key in tempApis) {
            if (tempApis.hasOwnProperty(key)) {
                apis[key] = async (...args) => {
                    let res
                    try {
                        res = await tempApis[key](...args);
                    } catch (error) {
                        ElMessage.error(`调用 ${key} 接口失败。`)
                        throw error;
                    }
                    if (res.success) {
                        if (import.meta.env.DEV) console.log(res.data)
                        return res.data;
                    }
                    if (res.message) {
                        ElMessage.error(res.message)
                    }
                    throw new Error(res.message);
                };
            }
        }
    }
}

