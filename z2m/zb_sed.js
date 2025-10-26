const { Buffer } = require('node:buffer');
const util = require('node:util');
const {Zcl} = require('zigbee-herdsman');
const {enumLookup,numeric,deviceAddCustomCluster,onOff,binary, battery} = require('zigbee-herdsman-converters/lib/modernExtend');
const fz = require('zigbee-herdsman-converters/converters/fromZigbee');
const tz = require('zigbee-herdsman-converters/converters/toZigbee');
const exposes = require('zigbee-herdsman-converters/lib/exposes');
const constants = require('zigbee-herdsman-converters/lib/constants');
const reporting = require('zigbee-herdsman-converters/lib/reporting');
const ota = require('zigbee-herdsman-converters/lib/ota');
const utils = require('zigbee-herdsman-converters/lib/utils');
const globalStore = require('zigbee-herdsman-converters/lib/store');
const {logger} = require('zigbee-herdsman-converters/lib/logger');
const e = exposes.presets;
const eo = exposes.options;
const ea = exposes.access;

const NS = 'zhc:orlangur';

const orlangurAccelExtended = {
    extendedStatus: () => {
        const exposes = [
            e.numeric('status1', ea.STATE_GET).withLabel('Status1').withCategory('diagnostic'),
            e.numeric('status2', ea.STATE_GET).withLabel('Status2').withCategory('diagnostic'),
            e.numeric('status3', ea.STATE_GET).withLabel('Status3').withCategory('diagnostic'),
        ];

        const fromZigbee = [
            {
                cluster: 'customStatus',
                type: ['attributeReport', 'readResponse'],
                convert: (model, msg, publish, options, meta) => {
                    const result = {};
                    if (data['status1'] !== undefined) 
                        result['status1'] = data['status1'];
                    if (data['status2'] !== undefined) 
                        result['status2'] = data['status2'];
                    if (data['status3'] !== undefined) 
                        result['status3'] = data['status3'];
                    return result
                }
            }
        ];

        const toZigbee = [
            {
                key: ['status1', 'status2', 'status3'],
                convertGet: async (entity, key, meta) => {
                    await entity.read('customStatus', [key]);
                },
            }
        ];

        return {
            exposes,
            fromZigbee,
            toZigbee,
            isModernExtend: true,
        };
    },
}

const definition = {
    zigbeeModel: ['SED-NG'],
    model: 'SED-NG',
    fingerprint: [{modelID: 'SED-NG', applicationVersion: 1, priority: -1},],
    vendor: 'SFINAE',
    description: 'SED template z2m converter',
    extend: [
        // deviceAddCustomCluster('customStatus', {
        //     ID: 0xfc80,
        //     attributes: {
        //         status1: {ID: 0x0000, type: Zcl.DataType.INT16},
        //         status2: {ID: 0x0001, type: Zcl.DataType.INT16},
        //         status3: {ID: 0x0002, type: Zcl.DataType.INT16},
        //     },
        //     commands: {},
        //     commandsResponse: {}
        // }),
        battery({
            voltage: true, 
            voltageReporting: true
        })
    ],
    configure: async (device, coordinatorEndpoint) => {
        const endpoint = device.getEndpoint(1);
        // await reporting.bind(endpoint, coordinatorEndpoint, ['customStatus']);
        // await endpoint.read('customStatus', [ 'status1', 'status2', 'status3']);

        // await endpoint.configureReporting('customStatus', [
        //     {
        //         attribute: 'status1',
        //         minimumReportInterval: 30,
        //         maximumReportInterval: constants.repInterval.HOUR,
        //         reportableChange: 1,
        //     },
        // ]);
        //
        // await endpoint.configureReporting('customStatus', [
        //     {
        //         attribute: 'status2',
        //         minimumReportInterval: 30,
        //         maximumReportInterval: constants.repInterval.HOUR,
        //         reportableChange: 1,
        //     },
        // ]);
        //
        // await endpoint.configureReporting('customStatus', [
        //     {
        //         attribute: 'status3',
        //         minimumReportInterval: 30,
        //         maximumReportInterval: constants.repInterval.HOUR,
        //         reportableChange: 1,
        //     },
        // ]);
    },

};

module.exports = definition;
