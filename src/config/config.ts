import 'dotenv/config';
const _config = {
    PORT : process.env.PORT || 3000,

}
const configuration = Object.freeze(_config);

export default configuration;
