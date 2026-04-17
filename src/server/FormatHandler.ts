import { XMLDocument2 } from '@servicenow/glide';
import '@servicenow/sdk/global'

export class FormatHandler {
    serialize(data: object, format: string, csvMode?: string): string{
        if (format === 'JSON'){
            return JSON.stringify(data);
        }else if (format === 'XML'){
            return this.toXml(data);
        }else if (format === 'CSV' && csvMode === 'Inline'){
            const keys = Object.keys(data);
            const values = Object.values(data);
            const headerRow = keys.join(',');
            const dataRow = values.join(',');
            return `${headerRow}\n${dataRow}`;
        }else if (format === 'CSV' && csvMode === 'File'){
            throw new Error('CSV file mode not yet implemented');
        }else{
            throw new Error('Unsupported format: ' + format);
        }
    }

    deserialize(raw: string, format: string, csvMode?: string): object{
        if (format === 'JSON'){
            return JSON.parse(raw);
        }else if (format === 'XML'){
            return this.fromXml(raw);
        }else if (format === 'CSV' && csvMode === 'Inline'){
            const rows = raw.split('\n')
            const headers = rows[0].split(',')
            const values = rows[1].split(',')
            
            const result = {}
            headers.forEach((header, index) => {
                result[header] = values[index]
            })
            return result 
        }else{
            throw new Error('Unsupported format: ' + format)
        }
    }

    private toXml(data: object){
        let xml = '<record>'
        for (const [key, value] of Object.entries(data)) {
            xml += `<${key}>${value}</${key}>`
        }
        xml += '</record>'
        return xml
    }

    private fromXml(raw: string): object {
        const xmlDoc = new XMLDocument2();
        xmlDoc.parseXML(raw);
        const result: Record<string, string> = {};
        const iterator = xmlDoc.getFirstNode('record').getChildNodeIterator();
        while(iterator.hasNext()){
            const node = iterator.next();
            const key = node.getLocalName();
            const value = node.getTextContent();
            result[key] = value;
        }
        return result;
    }
}