import { IntegrationMessageReturn, Metadata, NoDeltaIntegrationFlow } from '@tunnelhub/sdk';
import { IntegrationModel } from '../types/integration';
import metadata from '../metadata';

export default class Integration extends NoDeltaIntegrationFlow<IntegrationModel> {
  constructor(event: any, context: any) {
    super(event, context);
    /**
     * It is mandatory to have the constructor call the super with the event of the main handler.
     * You can get the systems configured in automation and save them in a class attribute for further use.
     */
  }

  /* istanbul ignore next */
  defineMetadata(): Metadata[] {
    return metadata;
  }

  async loadSourceSystemData(payload?: any): Promise<IntegrationModel[]> {
    /**
     * Return the source system data as a plain array of objects
     *
     * This is the method where you will extract your source data
     * If your automation is a webhook, the payload sent will be available in the "payload" parameter.
     *
     * The implementation of this method is mandatory
     */
    return [];
  }

  async sendData(item: IntegrationModel, _uuid: string): Promise<IntegrationMessageReturn> {
    /**
     * Send item in the target system and return a message to the monitoring
     */
    return ({
      data: {},
      message: 'Send successfully',
    });
  }
}
