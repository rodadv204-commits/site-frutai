import fruitBaseRaw from '../../../Frutai/src/data/comprehensive_fruit_base.json';

class KnowledgeBase {
    constructor() {
        this.db = fruitBaseRaw;
    }

    getVersion() {
        return this.db.version;
    }

    getAllItems() {
        return this.db.fruits || {};
    }

    getItemNamesByLanguage(lang = 'pt') {
        const items = this.getAllItems();
        const catalog = [];

        for (const [key, data] of Object.entries(items)) {
            // Default to PT if the specific language translation is missing
            const localizedName = data.names?.[lang] || data.names?.['pt'] || key;
            catalog.push({
                key,
                localizedName,
                category: data.category || 'fruit',
                psychoactive_warning: !!data.psychoactive_warning,
                toxicity_alert: data.toxicity_alert || null
            });
        }

        return catalog;
    }

    getItemDetails(key, lang = 'pt') {
        const items = this.getAllItems();
        const data = items[key];

        if (!data) return null;

        return {
            ...data,
            displayName: data.names?.[lang] || data.names?.['pt'] || key,
        };
    }
}

const knowledgeBaseInstance = new KnowledgeBase();
export default knowledgeBaseInstance;
