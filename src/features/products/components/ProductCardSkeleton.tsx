export default function ProductCardSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-48 rounded-ui bg-alt" />
      <div className="h-4 w-3/4 rounded-ui bg-alt" />
      <div className="h-4 w-1/3 rounded-ui bg-alt" />
      <div className="h-3 w-1/2 rounded-ui bg-alt" />
    </div>
  );
}
