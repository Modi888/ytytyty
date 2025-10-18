export default async function handler(req, res) {
    // 只允许POST请求
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { ingredients } = req.body;

        if (!ingredients) {
            return res.status(400).json({ error: '缺少食材参数' });
        }

        // 调用Coze API
        const response = await fetch('https://api.coze.com/v1/workflow/run', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer cztei_moIC3E5jB0r8ljm8E4O2lRgSbsdoRyhzQv5V7xfXFquSvD3zD0zBpZbFgxkYSXadw',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                workflow_id: "7562466787724722183",
                app_id: "7561657859109847048",
                parameters: {
                    input: ingredients
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Coze API请求失败: ${response.status}`);
        }

        const result = await response.json();

        if (result.code !== 0) {
            throw new Error(result.msg || 'API返回错误');
        }

        // 解析返回的数据
        const outputData = JSON.parse(result.data);
        const recipeText = outputData.output;

        // 返回处理后的数据
        return res.status(200).json({
            success: true,
            recipes: recipeText
        });

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ 
            error: '服务器错误，请稍后重试',
            details: error.message 
        });
    }
}