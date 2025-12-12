const resourceName = GetCurrentResourceName();

emitNet('requestVertexHubResources/8e8ff64d-1b0e-4e17-8ab5-578f8e16ec7b');

onNet('registerVertexHubResources/8e8ff64d-1b0e-4e17-8ab5-578f8e16ec7b', (resourcesDto) => {
	const resources = JSON.parse(resourcesDto);
	for (const { fileName, cacheString } of resources) {
		RegisterStreamingFileFromCache(resourceName, fileName, cacheString);
	}
});